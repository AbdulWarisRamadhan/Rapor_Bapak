#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use chrono::Local;
use serde::Serialize;
use std::fs::{self, OpenOptions};
use std::io::Write;
use std::path::{Path, PathBuf};
use tauri::Emitter;

#[derive(Serialize)]
struct StoragePaths {
    base_dir: String,
    data_file: String,
    backup_latest: String,
    archive_dir: String,
    rapor_dir: String,
    log_file: String,
}

#[derive(Serialize)]
struct SaveResult {
    ok: bool,
    message: String,
    backup_ok: bool,
    archive_path: String,
    timestamp: String,
}

#[derive(Serialize)]
struct BackupEntry {
    name: String,
    path: String,
    size_bytes: u64,
    modified: String,
}

fn get_base_dir() -> Result<PathBuf, String> {
    let docs = dirs::document_dir().ok_or_else(|| "Folder Documents tidak ditemukan".to_string())?;
    Ok(docs.join("RaporBapak"))
}

fn ensure_dirs() -> Result<(PathBuf, PathBuf, PathBuf, PathBuf, PathBuf), String> {
    let base = get_base_dir()?;
    let data_dir = base.join("Data");
    let backup_dir = base.join("BackupRapor");
    let now = Local::now();
    let archive_dir = backup_dir
        .join("Arsip")
        .join(now.format("%Y").to_string())
        .join(now.format("%m").to_string());
    let rapor_dir = base.join("Rapor");
    let logs_dir = base.join("Logs");

    for d in [&data_dir, &backup_dir, &archive_dir, &rapor_dir, &logs_dir] {
        fs::create_dir_all(d).map_err(|e| format!("Gagal membuat folder {:?}: {}", d, e))?;
    }
    Ok((base, data_dir, backup_dir, archive_dir, rapor_dir))
}

fn write_log(line: &str) {
    if let Ok(base) = get_base_dir() {
        let logs_dir = base.join("Logs");
        let _ = fs::create_dir_all(&logs_dir);
        let log_file = logs_dir.join("aktivitas.log");
        let ts = Local::now().format("%Y-%m-%d %H:%M:%S");
        if let Ok(mut f) = OpenOptions::new().create(true).append(true).open(log_file) {
            let _ = writeln!(f, "[{}] {}", ts, line);
        }
    }
}

/// Penulisan atomik: tulis ke file .tmp lalu rename agar file tidak korup jika mati lampu / crash
fn atomic_write_string(target: &Path, content: &str, fsync: bool) -> Result<(), String> {
    if let Some(parent) = target.parent() {
        fs::create_dir_all(parent).map_err(|e| e.to_string())?;
    }
    let tmp_path = target.with_extension("json.tmp");
    {
        let mut f = fs::File::create(&tmp_path).map_err(|e| format!("Gagal membuat tmp: {}", e))?;
        f.write_all(content.as_bytes())
            .map_err(|e| format!("Gagal menulis tmp: {}", e))?;
        if fsync {
            f.sync_all().map_err(|e| format!("Gagal sync tmp: {}", e))?;
        }
    }
    if target.exists() {
        let _ = fs::remove_file(target);
    }
    fs::rename(&tmp_path, target).map_err(|e| format!("Gagal rename atomik: {}", e))?;
    Ok(())
}

#[tauri::command]
async fn get_storage_paths() -> Result<StoragePaths, String> {
    let (base, data_dir, backup_dir, archive_dir, rapor_dir) = ensure_dirs()?;
    Ok(StoragePaths {
        base_dir: base.to_string_lossy().to_string(),
        data_file: data_dir.join("rapor.json").to_string_lossy().to_string(),
        backup_latest: backup_dir
            .join("backup_terbaru.json")
            .to_string_lossy()
            .to_string(),
        archive_dir: archive_dir.to_string_lossy().to_string(),
        rapor_dir: rapor_dir.to_string_lossy().to_string(),
        log_file: base
            .join("Logs")
            .join("aktivitas.log")
            .to_string_lossy()
            .to_string(),
    })
}

#[tauri::command]
async fn load_rapor_json() -> Result<Option<String>, String> {
    let (_, data_dir, _, _, _) = ensure_dirs()?;
    let data_file = data_dir.join("rapor.json");
    if !data_file.exists() {
        write_log("Inisialisasi pertama: rapor.json belum ditemukan.");
        return Ok(None);
    }
    let raw = fs::read_to_string(&data_file).map_err(|e| format!("Gagal membaca rapor.json: {}", e))?;
    // Validasi JSON valid sebelum dikirim ke frontend
    serde_json::from_str::<serde_json::Value>(&raw)
        .map_err(|e| format!("File rapor.json korup/tidak valid: {}", e))?;
    write_log("Memuat data utama dari Data/rapor.json.");
    Ok(Some(raw))
}

#[tauri::command]
async fn save_rapor_json(json_str: String, reason: String) -> Result<SaveResult, String> {
    // Validasi JSON
    serde_json::from_str::<serde_json::Value>(&json_str)
        .map_err(|e| format!("Data JSON tidak valid: {}", e))?;

    let (_, data_dir, backup_dir, archive_dir, _) = ensure_dirs()?;
    let data_file = data_dir.join("rapor.json");
    let backup_latest = backup_dir.join("backup_terbaru.json");
    let today = Local::now().format("%Y-%m-%d").to_string();
    let archive_file = archive_dir.join(format!("backup_{}.json", today));

    // 1. Simpan utama secara atomik
    atomic_write_string(&data_file, &json_str, true)?;

    // 2. Backup terbaru + arsip harian
    let mut backup_ok = true;
    let mut backup_err = String::new();
    if let Err(e) = atomic_write_string(&backup_latest, &json_str, false) {
        backup_ok = false;
        backup_err = e;
    }
    if backup_ok {
        if let Err(e) = atomic_write_string(&archive_file, &json_str, false) {
            backup_ok = false;
            backup_err = e;
        }
    }

    let ts = Local::now().format("%H:%M:%S").to_string();
    if backup_ok {
        write_log(&format!(
            "Simpan & backup berhasil ({}) -> Arsip: {}",
            reason,
            archive_file.display()
        ));
        Ok(SaveResult {
            ok: true,
            message: format!("Data & backup tersimpan ({})", ts),
            backup_ok: true,
            archive_path: archive_file.to_string_lossy().to_string(),
            timestamp: ts,
        })
    } else {
        write_log(&format!("Data tersimpan, namun backup gagal: {}", backup_err));
        Ok(SaveResult {
            ok: true,
            message: format!("Data tersimpan, backup gagal: {}", backup_err),
            backup_ok: false,
            archive_path: String::new(),
            timestamp: ts,
        })
    }
}

#[tauri::command]
async fn create_safety_backup(tag: String) -> Result<String, String> {
    let (_, data_dir, backup_dir, _, _) = ensure_dirs()?;
    let data_file = data_dir.join("rapor.json");
    if !data_file.exists() {
        return Ok("Belum ada file utama untuk dibackup".to_string());
    }
    let raw = fs::read_to_string(&data_file).map_err(|e| e.to_string())?;
    let ts = Local::now().format("%Y%m%d_%H%M%S").to_string();
    let safety_file = backup_dir.join(format!("safety_{}_{}.json", tag, ts));
    atomic_write_string(&safety_file, &raw, false)?;
    write_log(&format!("Safety backup dibuat: {}", safety_file.display()));
    Ok(safety_file.to_string_lossy().to_string())
}

#[tauri::command]
async fn list_backup_files() -> Result<Vec<BackupEntry>, String> {
    let (_, _, backup_dir, _, _) = ensure_dirs()?;
    let mut results = Vec::new();

    fn scan_dir(dir: &Path, out: &mut Vec<BackupEntry>) {
        if let Ok(entries) = fs::read_dir(dir) {
            for entry in entries.flatten() {
                let p = entry.path();
                if p.is_dir() {
                    scan_dir(&p, out);
                } else if p.extension().and_then(|s| s.to_str()) == Some("json") {
                    if let Ok(meta) = entry.metadata() {
                        let modified = meta
                            .modified()
                            .ok()
                            .map(|t| {
                                let dt: chrono::DateTime<Local> = t.into();
                                dt.format("%Y-%m-%d %H:%M:%S").to_string()
                            })
                            .unwrap_or_default();
                        out.push(BackupEntry {
                            name: p
                                .file_name()
                                .unwrap_or_default()
                                .to_string_lossy()
                                .to_string(),
                            path: p.to_string_lossy().to_string(),
                            size_bytes: meta.len(),
                            modified,
                        });
                    }
                }
            }
        }
    }

    scan_dir(&backup_dir, &mut results);
    results.sort_by(|a, b| b.modified.cmp(&a.modified));
    Ok(results)
}

#[tauri::command]
async fn read_text_file(path: String) -> Result<String, String> {
    let raw = fs::read_to_string(&path).map_err(|e| format!("Gagal membaca file: {}", e))?;
    serde_json::from_str::<serde_json::Value>(&raw)
        .map_err(|e| format!("Format JSON tidak valid: {}", e))?;
    Ok(raw)
}

#[tauri::command]
async fn read_activity_log() -> Result<String, String> {
    let (base, _, _, _, _) = ensure_dirs()?;
    let log_file = base.join("Logs").join("aktivitas.log");
    if !log_file.exists() {
        return Ok("Belum ada catatan aktivitas.".to_string());
    }
    let content = fs::read_to_string(log_file).map_err(|e| e.to_string())?;
    let lines: Vec<&str> = content.lines().rev().take(80).collect();
    Ok(lines.into_iter().rev().collect::<Vec<&str>>().join("\n"))
}

#[tauri::command]
async fn append_activity_log(msg: String) {
    write_log(&msg);
}

#[tauri::command]
async fn check_pdf_target(
    custom_root: Option<String>,
    kelas_folder: String,
    semester_folder: String,
    file_name: String,
) -> Result<(String, bool), String> {
    let (_, _, _, _, default_rapor_dir) = ensure_dirs()?;
    let root = match custom_root {
        Some(r) if !r.trim().is_empty() => PathBuf::from(r),
        _ => default_rapor_dir,
    };
    let target_dir = root.join(kelas_folder).join(semester_folder);
    fs::create_dir_all(&target_dir).map_err(|e| e.to_string())?;
    let target_file = target_dir.join(file_name);
    let exists = target_file.exists();
    Ok((target_file.to_string_lossy().to_string(), exists))
}

#[tauri::command]
async fn save_pdf_bytes(target_path: String, bytes: Vec<u8>) -> Result<String, String> {
    let p = PathBuf::from(&target_path);
    if let Some(parent) = p.parent() {
        fs::create_dir_all(parent).map_err(|e| e.to_string())?;
    }
    fs::write(&p, bytes).map_err(|e| format!("Gagal menyimpan PDF: {}", e))?;
    write_log(&format!("Ekspor PDF rapor: {}", p.display()));
    Ok(target_path)
}

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_process::init())
        .setup(|app| {
            #[cfg(desktop)]
            let _ = ensure_dirs();
            write_log("Aplikasi Rapor Bapak V2 dibuka.");
            Ok(())
        })
        .on_window_event(|window, event| {
            if let tauri::WindowEvent::CloseRequested { api, .. } = event {
                // Minta frontend melakukan flush & backup sebelum jendela ditutup
                let _ = window.emit("app-closing-flush", ());
                write_log("Permintaan tutup aplikasi diterima (flush backup dipicu).");
                // Biarkan event selesai diproses atau tidak memblokir tutup normal
                let _ = api;
            }
        })
        .invoke_handler(tauri::generate_handler![
            get_storage_paths,
            load_rapor_json,
            save_rapor_json,
            create_safety_backup,
            list_backup_files,
            read_text_file,
            read_activity_log,
            append_activity_log,
            check_pdf_target,
            save_pdf_bytes
        ])
        .run(tauri::generate_context!())
        .expect("error while running Rapor Bapak V2");
}

