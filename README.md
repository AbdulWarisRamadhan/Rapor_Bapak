# Rapor Bapak V2 — Aplikasi Desktop Pengelolaan Rapor Sekolah (Tauri v2 + JSON Lokal)

Aplikasi pengelolaan rapor sekolah berbasis **Windows Desktop (Tauri v2)** dengan penyimpanan **100% lokal (JSON)** di `Documents/RaporBapak/`, tanpa memerlukan internet, akun, maupun server eksternal.

## Struktur Penyimpanan Lokal Otomatis
```text
Documents/
└── RaporBapak/
    ├── Data/
    │   └── rapor.json
    ├── BackupRapor/
    │   ├── backup_terbaru.json
    │   └── Arsip/
    │       └── YYYY/MM/backup_YYYY-MM-DD.json
    ├── Rapor/
    │   └── Kelas_X/Semester_Y/Rapor_Nama_Kelas_Semester_Tahun.pdf
    └── Logs/
        └── aktivitas.log
```

## Cara Build Installer Windows (.exe) via GitHub Actions
1. Push seluruh isi folder ini ke repository GitHub (`main`).
2. Buka tab **Actions → Build Rapor Bapak V2 Windows Installer (.exe)**.
3. Setelah selesai, unduh *artifact* **`Rapor-Bapak-V2-Windows-Setup`** yang berisi installer `.exe` Windows.

## Konfigurasi Tauri Updater (Opsional untuk Auto-Update via GitHub Releases)
1. Buat pasangan kunci penandatangan update di terminal:
   ```bash
   npx tauri signer generate -w ~/.tauri/raporbapak.key
   ```
2. Masukkan *public key* ke `src-tauri/tauri.conf.json` pada bagian `plugins.updater.pubkey`, dan simpan *private key* sebagai GitHub Secret `TAURI_SIGNING_PRIVATE_KEY` jika ingin menandatangani rilis otomatis.
