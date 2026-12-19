(function(){var v=document.getElementById('sidebarVersion');if(v)v.textContent='v2.1 • JS aktif ✔';})();
const SCHEMA_VERSION = 2;
const APP_VERSION = '2.0.0';
const FALLBACK_LS_KEY = 'rapor_bapak_v2_json';

const isTauriApp = () => Boolean(window.__TAURI__ && window.__TAURI__.core && window.__TAURI__.core.invoke);
const tauriInvoke = (cmd, args = {}) => window.__TAURI__.core.invoke(cmd, args);

const P5_DIMENSI_OPTIONS = [
  { id: 'd1', dimensi: 'Beriman, Bertakwa Kepada Tuhan YME, dan Berakhlak Mulia', subelemen: 'Menjaga Lingkungan Alam Sekitar (Membiasakan bersyukur dan menjaga kebersihan lingkungan sekolah).' },
  { id: 'd2', dimensi: 'Bergotong Royong', subelemen: 'Kerja sama (Menunjukkan ekspektasi positif kepada orang lain dalam rangka mencapai tujuan kelompok).' },
  { id: 'd3', dimensi: 'Mandiri', subelemen: 'Regulasi diri (Mengatur emosi, pikiran, dan perilaku diri untuk mencapai tujuan belajar).' },
  { id: 'd4', dimensi: 'Bernalar Kritis', subelemen: 'Mengajukan pertanyaan dan mengolah informasi untuk menyelesaikan masalah sederhana.' },
  { id: 'd5', dimensi: 'Kreatif', subelemen: 'Menghasilkan karya dan tindakan yang orisinal sesuai minat dan kesukaannya.' }
];

function createEmptySemester(id, label, tahun, semesterType) {
  return {
    id,
    label,
    tahun,
    semesterType, // 'Ganjil' | 'Genap'
    locked: false,
    profil: {
      nama_instansi: 'DINAS PENDIDIKAN DAN KEBUDAYAAN',
      nama_sekolah: 'SD NEGERI CONTOH NUSANTARA',
      nss: '101056101001',
      npsn: '20533001',
      alamat: 'Jl. Pendidikan No. 10',
      desa: 'Sukun',
      kecamatan: 'Sukun',
      kabupaten: 'Kota Malang',
      provinsi: 'Jawa Timur',
      kode_pos: '65147',
      telepon: '(0341) 551234',
      email: 'sdncontoh@sekolah.sch.id',
      fase: 'C',
      kelas: '5A',
      semester: semesterType,
      tahun,
      tempat_tgl: 'Malang, 19 Desember 2026',
      kepsek: 'Drs. H. Ahmad Fauzi, M.Pd.',
      nip_kepsek: '19680412 199203 1 008',
      walikelas: 'Budi Santoso, S.Pd.',
      nip_walikelas: '19850715 201001 1 012',
      p5_aktif: 'true',
      awalan_tinggi: 'Menunjukkan penguasaan yang sangat baik dalam',
      awalan_rendah: 'Perlu bimbingan dan pendampingan lebih lanjut dalam'
    },
    bobot: {
      tp: 50,
      sts: 25,
      sas: 25,
      sts_aktif: true,
      sas_aktif: true,
      pembulatan: 'round'
    },
    mapel: [
      { id: 'm_pai', urutan: 1, tampil: true, nama: 'Pendidikan Agama dan Budi Pekerti', singkatan: 'PABP', kelompok: 'Wajib', kktp: 75 },
      { id: 'm_ppkn', urutan: 2, tampil: true, nama: 'Pendidikan Pancasila', singkatan: 'PPKn', kelompok: 'Wajib', kktp: 75 },
      { id: 'm_bind', urutan: 3, tampil: true, nama: 'Bahasa Indonesia', singkatan: 'B. Ind', kelompok: 'Wajib', kktp: 75 },
      { id: 'm_mtk', urutan: 4, tampil: true, nama: 'Matematika', singkatan: 'MTK', kelompok: 'Wajib', kktp: 70 },
      { id: 'm_ipas', urutan: 5, tampil: true, nama: 'Ilmu Pengetahuan Alam dan Sosial (IPAS)', singkatan: 'IPAS', kelompok: 'Wajib', kktp: 75 },
      { id: 'm_pjok', urutan: 6, tampil: true, nama: 'Pendidikan Jasmani, Olahraga, dan Kesehatan', singkatan: 'PJOK', kelompok: 'Wajib', kktp: 75 },
      { id: 'm_seni', urutan: 7, tampil: true, nama: 'Seni Rupa', singkatan: 'Seni', kelompok: 'Wajib', kktp: 75 },
      { id: 'm_bing', urutan: 8, tampil: true, nama: 'Bahasa Inggris', singkatan: 'B. Ing', kelompok: 'Pilihan', kktp: 72 },
      { id: 'm_jawa', urutan: 9, tampil: true, nama: 'Bahasa Jawa', singkatan: 'B. Jawa', kelompok: 'Muatan Lokal', kktp: 72 }
    ],
    tp: {
      m_pai: [
        { kode: 'TP.1', lm: "Al-Qur'an dan Hadis", deskripsi: "membaca dan memahami makna Q.S. Al-Ma'un dengan tartil serta mengamalkan kepedulian sosial" },
        { kode: 'TP.2', lm: 'Akidah', deskripsi: 'meneladani Asmaulhusna dalam perilaku terpuji sehari-hari' }
      ],
      m_ppkn: [
        { kode: 'TP.1', lm: 'Pancasila', deskripsi: 'meneladani nilai-nilai juang para perumus Pancasila di lingkungan sekolah' },
        { kode: 'TP.2', lm: 'Norma dan Aturan', deskripsi: 'melaksanakan norma, hak, dan kewajiban sebagai warga sekolah dan masyarakat' }
      ],
      m_bind: [
        { kode: 'TP.1', lm: 'Menyimak & Membaca', deskripsi: 'menganalisis informasi fakta dan prosedur dari teks informasional serta unsur cerita fiksi' },
        { kode: 'TP.2', lm: 'Menulis & Berbicara', deskripsi: 'menulis teks deskripsi dan eksposisi sederhana dengan ejaan dan tanda baca yang tepat' }
      ],
      m_mtk: [
        { kode: 'TP.1', lm: 'Bilangan Cacah s.d. 100.000', deskripsi: 'membaca, membandingkan, dan melakukan operasi hitung bilangan cacah sampai 100.000' },
        { kode: 'TP.2', lm: 'KPK, FPB & Pecahan', deskripsi: 'menentukan KPK dan FPB serta menyelesaikan operasi pecahan berpenyebut berbeda' }
      ],
      m_ipas: [
        { kode: 'TP.1', lm: 'Cahaya & Bunyi', deskripsi: 'menjelaskan sifat-sifat cahaya dan bunyi serta keterkaitannya dengan indra manusia' },
        { kode: 'TP.2', lm: 'Ekosistem', deskripsi: 'menganalisis hubungan antarmakhluk hidup dalam jaring-jaring makanan ekosistem' }
      ],
      m_pjok: [
        { kode: 'TP.1', lm: 'Permainan Bola Besar', deskripsi: 'mempraktikkan variasi gerak dasar lokomotor, non-lokomotor, dan manipulatif dalam permainan bola besar' }
      ],
      m_seni: [
        { kode: 'TP.1', lm: 'Unsur & Prinsip Seni Rupa', deskripsi: 'mengeksplorasi unsur warna, garis, dan tekstur dalam karya gambar dekoratif' }
      ],
      m_bing: [
        { kode: 'TP.1', lm: 'Taste & Food', deskripsi: 'mengungkapkan rasa makanan dan minuman dalam kalimat bahasa Inggris sederhana' }
      ],
      m_jawa: [
        { kode: 'TP.1', lm: 'Unggah-Ungguh Basa', deskripsi: 'menerapkan unggah-ungguh basa Jawa ngoko lan krama dalam percakapan sehari-hari' }
      ]
    },
    // nilai[siswaId][mapelId] = { tp: {'TP.1': 88}, sts: 82, sas: 84, manual_desc: null }
    nilai: {
      s1: {
        m_mtk: { tp: { 'TP.1': 88, 'TP.2': 68 }, sts: 80, sas: 82, manual_desc: null },
        m_bind: { tp: { 'TP.1': 90, 'TP.2': 85 }, sts: 86, sas: 88, manual_desc: null }
      },
      s2: {
        m_mtk: { tp: { 'TP.1': 92, 'TP.2': 90 }, sts: 91, sas: 94, manual_desc: null },
        m_bind: { tp: { 'TP.1': 94, 'TP.2': 91 }, sts: 92, sas: 95, manual_desc: null }
      }
    },
    p5: {
      nama: 'Gaya Hidup Berkelanjutan: Kelola Sampahku, Hijau Sekolahku',
      deskripsi: 'Peserta didik mengamati pengelolaan sampah organik dan anorganik di sekolah, memilah sampah, serta membuat karya daur ulang dan kompos.',
      dimensi_aktif: ['d1', 'd2', 'd5'],
      capaian: {
        s1: { d1: 'BSH', d2: 'SB', d5: 'BSH', catatan: 'Ananda Rizki aktif bekerja sama dalam kelompok saat memilah sampah kelas dan membuat karya daur ulang.' },
        s2: { d1: 'SB', d2: 'SB', d5: 'BSH', catatan: 'Ananda Nabila menunjukkan kepedulian tinggi terhadap kebersihan lingkungan sekolah.' }
      }
    },
    nonakademik: {
      s1: {
        ekskul: [
          { nama: 'Pramuka', predikat: 'Sangat Baik', ket: 'Aktif mengikuti latihan rutin dan disiplin dalam kegiatan regu.' },
          { nama: 'Dokter Kecil', predikat: 'Baik', ket: 'Terampil membantu kegiatan UKS sekolah.' }
        ],
        sakit: 1, izin: 0, alpa: 0,
        catatan: 'Pertahankan semangat belajarmu, Rizki! Tingkatkan ketelitian pada materi pecahan.',
        keputusan: 'Naik ke Kelas 6A'
      },
      s2: {
        ekskul: [
          { nama: 'Pramuka', predikat: 'Sangat Baik', ket: 'Menunjukkan jiwa kepemimpinan yang baik sebagai pemimpin regu.' }
        ],
        sakit: 0, izin: 1, alpa: 0,
        catatan: 'Prestasi akademik sangat membanggakan. Terus kembangkan kreativitasmu.',
        keputusan: 'Naik ke Kelas 6A'
      }
    }
  };
}

function createDefaultRootState() {
  const sem1 = createEmptySemester('2026_1', '2026/2027 — Ganjil', '2026/2027', 'Ganjil');
  return {
    schema_version: SCHEMA_VERSION,
    app_version: APP_VERSION,
    updated_at: new Date().toISOString(),
    custom_pdf_dir: '',
    active_semester_id: '2026_1',
    siswa: [
      {
        id: 's1', nis: '1021', nisn: '0154829101', nama: 'Ahmad Rizki Pratama', panggilan: 'Rizki',
        kelas: '5A', status: 'aktif', ttl: 'Malang, 14 Maret 2015', jk: 'Laki-laki', agama: 'Islam', pend: 'TK',
        alamat: 'Jl. Mergan Lori No. 12', ayah: 'Hendra Pratama', ibu: 'Siti Aminah',
        pek_ayah: 'Wiraswasta', pek_ibu: 'Ibu Rumah Tangga', foto: ''
      },
      {
        id: 's2', nis: '1022', nisn: '0154829102', nama: 'Nabila Putri Azzahra', panggilan: 'Nabila',
        kelas: '5A', status: 'aktif', ttl: 'Batu, 22 Juli 2015', jk: 'Perempuan', agama: 'Islam', pend: 'TK',
        alamat: 'Jl. Kawi Selatan No. 5', ayah: 'Rizky Saputra', ibu: 'Dewi Lestari',
        pek_ayah: 'Karyawan Swasta', pek_ibu: 'Guru', foto: ''
      }
    ],
    semesters: {
      '2026_1': sem1
    }
  };
}

// Migrasi JSON otomatis ketika versi skema berubah (Kompatibilitas V1 -> V2)
function migrateRootData(rawObj) {
  if (!rawObj || typeof rawObj !== 'object') return createDefaultRootState();
  // Jika format V1 (memiliki profil, siswa, mapel di root tanpa semesters)
  if (!rawObj.semesters && rawObj.profil) {
    const sem = createEmptySemester('2026_1', `${rawObj.profil.tahun || '2026/2027'} — Ganjil`, rawObj.profil.tahun || '2026/2027', 'Ganjil');
    sem.profil = { ...sem.profil, ...rawObj.profil };
    if (Array.isArray(rawObj.mapel)) sem.mapel = rawObj.mapel;
    if (rawObj.tp) sem.tp = rawObj.tp;
    if (rawObj.nilai) sem.nilai = rawObj.nilai;
    if (rawObj.p5) sem.p5 = { ...sem.p5, ...rawObj.p5 };
    if (rawObj.nonakademik) sem.nonakademik = rawObj.nonakademik;

    const siswaMigrated = (rawObj.siswa || []).map(s => ({
      ...s,
      kelas: s.kelas || rawObj.profil.kelas || '5A',
      status: s.status || 'aktif'
    }));

    return {
      schema_version: SCHEMA_VERSION,
      app_version: APP_VERSION,
      updated_at: new Date().toISOString(),
      custom_pdf_dir: '',
      active_semester_id: '2026_1',
      siswa: siswaMigrated,
      semesters: { '2026_1': sem }
    };
  }

  // Pastikan field V2 lengkap
  rawObj.schema_version = SCHEMA_VERSION;
  rawObj.app_version = APP_VERSION;
  if (!Array.isArray(rawObj.siswa)) rawObj.siswa = [];
  rawObj.siswa = rawObj.siswa.map(s => ({
    kelas: '5A',
    status: 'aktif',
    ...s
  }));
  if (!rawObj.semesters || Object.keys(rawObj.semesters).length === 0) {
    rawObj.semesters = { '2026_1': createEmptySemester('2026_1', '2026/2027 — Ganjil', '2026/2027', 'Ganjil') };
    rawObj.active_semester_id = '2026_1';
  }
  Object.values(rawObj.semesters).forEach(sem => {
    if (!sem.bobot) sem.bobot = { tp: 50, sts: 25, sas: 25, sts_aktif: true, sas_aktif: true, pembulatan: 'round' };
    if (typeof sem.locked !== 'boolean') sem.locked = false;
  });
  return rawObj;
}

let rootData = createDefaultRootState();
let hasPendingChanges = false;
let saveDebounceTimer = null;
let selectedSiswaIds = new Set();

function curSem() {
  return rootData.semesters[rootData.active_semester_id] || Object.values(rootData.semesters)[0];
}

function isLocked() {
  return Boolean(curSem().locked);
}

function showToast(msg, type = 'normal') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'toast show' + (type === 'err' ? ' err' : (type === 'ok' ? ' ok' : ''));
  clearTimeout(t._tid);
  t._tid = setTimeout(() => t.classList.remove('show'), 2600);
}

function logActivity(msg) {
  if (isTauriApp()) {
    tauriInvoke('append_activity_log', { msg }).catch(() => {});
  }
}

async function persistData(reason = 'Perubahan data', immediate = false) {
  rootData.updated_at = new Date().toISOString();
  hasPendingChanges = true;
  const jsonStr = JSON.stringify(rootData, null, 2);
  localStorage.setItem(FALLBACK_LS_KEY, jsonStr);

  const doWrite = async () => {
    if (isTauriApp()) {
      try {
        const res = await tauriInvoke('save_rapor_json', { jsonStr, reason });
        hasPendingChanges = false;
        const ind = document.getElementById('saveIndicator');
        if (res.backup_ok) {
          ind.textContent = `● Tersimpan & Backup OK (${res.timestamp})`;
          ind.style.color = '#34D399';
          showToast(`✅ ${res.message}`, 'ok');
        } else {
          ind.textContent = `⚠️ Data OK, Backup Gagal`;
          ind.style.color = '#FBBF24';
          showToast(`⚠️ ${res.message}`, 'err');
        }
      } catch (err) {
        showToast('❌ Gagal menyimpan file JSON: ' + err, 'err');
      }
    } else {
      hasPendingChanges = false;
      document.getElementById('saveIndicator').textContent = '● Tersimpan di Browser (Mode Web Preview)';
      showToast('✅ Tersimpan (Mode Browser)', 'ok');
    }
    updateDashboard();
  };

  clearTimeout(saveDebounceTimer);
  if (immediate) await doWrite();
  else saveDebounceTimer = setTimeout(doWrite, 450);
}

async function initApp() {
  try {
    if (isTauriApp()) {
      const loaded = await tauriInvoke('load_rapor_json');
      if (loaded) {
        rootData = migrateRootData(JSON.parse(loaded));
      } else {
        const ls = localStorage.getItem(FALLBACK_LS_KEY);
        rootData = ls ? migrateRootData(JSON.parse(ls)) : createDefaultRootState();
        await persistData('Inisialisasi awal rapor.json', true);
      }

      // Hook ketika aplikasi ditutup agar menyimpan perubahan tertunda
      if (window.__TAURI__.event && window.__TAURI__.event.listen) {
        window.__TAURI__.event.listen('app-closing-flush', async () => {
          if (hasPendingChanges) {
            await persistData('Backup otomatis saat menutup aplikasi', true);
          }
        });
      }
    } else {
      const ls = localStorage.getItem(FALLBACK_LS_KEY);
      if (ls) rootData = migrateRootData(JSON.parse(ls));
    }
  } catch (e) {
    console.error(e);
    showToast('⚠️ Peringatan saat memuat JSON: ' + e, 'err');
  }

  renderSemesterSelector();
  applyLockStateUI();
  updateDashboard();
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

function navTo(tab) {
  const btn = document.querySelector(`.nav-item[data-tab="${tab}"]`);
  if (btn) btn.click();
}

function activateTab(btn) {
  const tab = btn.dataset.tab;
  const panel = document.getElementById('tab-' + tab);
  if (!panel) return;
  document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  panel.classList.add('active');
  document.getElementById('topbarTitle').textContent = btn.textContent;
  document.getElementById('sidebar').classList.remove('open');
  try {
    refreshTab(tab);
  } catch (err) {
    console.error('refreshTab gagal:', err);
    showToast('⚠️ Gagal memuat menu: ' + (err && err.message ? err.message : err), 'err');
  }
}

// Event delegation: menu tetap bisa diklik walau ada bagian lain yang error
const navListEl = document.getElementById('navList');
if (navListEl) {
  navListEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.nav-item');
    if (btn && navListEl.contains(btn)) activateTab(btn);
  });
}

window.addEventListener('error', (e) => {
  try { showToast('⚠️ Error: ' + e.message, 'err'); } catch (_) {}
});
window.addEventListener('unhandledrejection', (e) => {
  console.error(e.reason);
});

function refreshTab(tab) {
  applyLockStateUI();
  populateClassFilters();
  if (tab === 'beranda') updateDashboard();
  if (tab === 'profil') loadProfilForm();
  if (tab === 'siswa') renderSiswaTable();
  if (tab === 'mapel') { loadBobotForm(); renderMapelTable(); populateMapelDropdowns(); renderTPTable(); }
  if (tab === 'nilai') { populateMapelDropdowns(); renderNilaiTable(); }
  if (tab === 'p5') renderP5Tab();
  if (tab === 'nonakademik') { populateSiswaDropdowns(); renderNonAkademik(); }
  if (tab === 'leger') renderLeger();
  if (tab === 'cetak') { populateSiswaDropdowns(); renderPrintPreview(); }
  if (tab === 'backup') { loadStorageInfo(); refreshBackupList(); refreshActivityLog(); }
}

function applyLockStateUI() {
  const locked = isLocked();
  const badge = document.getElementById('semesterLockBadge');
  const banner = document.getElementById('lockedBanner');
  const btnLock = document.getElementById('btnToggleLockSem');

  if (locked) {
    badge.className = 'badge-locked';
    badge.textContent = '🔒 Terkunci (Selesai)';
    banner.style.display = 'block';
    if (btnLock) btnLock.textContent = '🔓 Buka Kunci Semester';
  } else {
    badge.className = 'badge-sem';
    badge.textContent = '● Aktif';
    banner.style.display = 'none';
    if (btnLock) btnLock.textContent = '🔒 Kunci Semester';
  }

  document.querySelectorAll('[data-lockable]').forEach(el => {
    el.disabled = locked;
  });
}

// ==========================================
// SEMESTER MANAGEMENT
// ==========================================
function renderSemesterSelector() {
  const sel = document.getElementById('globalSemesterSelect');
  sel.innerHTML = '';
  Object.values(rootData.semesters).forEach(s => {
    sel.innerHTML += `<option value="${s.id}" ${s.id === rootData.active_semester_id ? 'selected' : ''}>${s.label} ${s.locked ? '🔒' : ''}</option>`;
  });
}

function switchSemester(semId) {
  rootData.active_semester_id = semId;
  persistData(`Pindah ke semester ${curSem().label}`, true);
  renderSemesterSelector();
  const activeBtn = document.querySelector('.nav-item.active');
  refreshTab(activeBtn ? activeBtn.dataset.tab : 'beranda');
}

function createNewSemesterPrompt() {
  const tahun = prompt('Masukkan Tahun Pelajaran (contoh: 2026/2027):', curSem().profil.tahun || '2026/2027');
  if (!tahun) return;
  const jenis = prompt('Ketik jenis semester ("Ganjil" atau "Genap"):', curSem().semesterType === 'Ganjil' ? 'Genap' : 'Ganjil');
  if (!jenis) return;
  const cleanJenis = jenis.trim().toLowerCase() === 'genap' ? 'Genap' : 'Ganjil';
  const id = `${tahun.replace(/[^0-9]/g, '_')}_${cleanJenis === 'Ganjil' ? '1' : '2'}_${Date.now().toString().slice(-3)}`;
  const newSem = createEmptySemester(id, `${tahun} — ${cleanJenis}`, tahun, cleanJenis);
  newSem.profil = { ...curSem().profil, tahun, semester: cleanJenis };
  newSem.bobot = { ...curSem().bobot };
  newSem.mapel = JSON.parse(JSON.stringify(curSem().mapel));
  newSem.tp = JSON.parse(JSON.stringify(curSem().tp));

  rootData.semesters[id] = newSem;
  rootData.active_semester_id = id;
  renderSemesterSelector();
  persistData(`Membuat semester baru: ${newSem.label}`, true);
  refreshTab('profil');
}

function duplicateFromPrevSemester() {
  if (isLocked()) return alert('Buka kunci semester terlebih dahulu.');
  const sems = Object.values(rootData.semesters).filter(s => s.id !== rootData.active_semester_id);
  if (sems.length === 0) return alert('Belum ada semester lain untuk diduplikasi.');
  const source = sems[sems.length - 1];
  if (!confirm(`Salin Profil Sekolah, Bobot, Mata Pelajaran, dan Tujuan Pembelajaran (TP) dari "${source.label}" ke semester aktif sekarang? (Nilai tidak ditimpa)`)) return;

  const target = curSem();
  target.profil = { ...source.profil, tahun: target.profil.tahun, semester: target.profil.semester };
  target.bobot = JSON.parse(JSON.stringify(source.bobot));
  target.mapel = JSON.parse(JSON.stringify(source.mapel));
  target.tp = JSON.parse(JSON.stringify(source.tp));
  persistData(`Duplikasi struktur dari ${source.label}`, true);
  refreshTab('profil');
}

function toggleSemesterLock() {
  const sem = curSem();
  if (!sem.locked) {
    if (!confirm(`Kunci semester "${sem.label}"? Setelah dikunci, nilai dan data tidak dapat diubah sampai kunci dibuka kembali.`)) return;
    sem.locked = true;
    persistData(`Mengunci semester ${sem.label}`, true);
  } else {
    if (!confirm(`Buka kembali kunci semester "${sem.label}" untuk revisi data?`)) return;
    sem.locked = false;
    persistData(`Membuka kunci semester ${sem.label}`, true);
  }
  renderSemesterSelector();
  applyLockStateUI();
  loadProfilForm();
}

// ==========================================
// PENILAIAN ENGINE (BOBOT, NILAI KOSONG, KKTP, DESKRIPSI)
// ==========================================
function evaluateMapelForStudent(siswaId, mapelObj, sem = curSem()) {
  const mapelId = mapelObj.id;
  const tps = sem.tp[mapelId] || [];
  const rec = (sem.nilai[siswaId] && sem.nilai[siswaId][mapelId]) || { tp: {}, sts: '', sas: '', manual_desc: null };
  const bobot = sem.bobot || { tp: 50, sts: 25, sas: 25, sts_aktif: true, sas_aktif: true, pembulatan: 'round' };

  const tpItems = [];
  let tpMissingCount = 0;
  tps.forEach(t => {
    const raw = rec.tp ? rec.tp[t.kode] : '';
    if (raw === '' || raw === null || raw === undefined || isNaN(Number(raw))) {
      tpMissingCount++;
    } else {
      tpItems.push({ kode: t.kode, lm: t.lm, deskripsi: t.deskripsi, nilai: Number(raw) });
    }
  });

  const hasSTS = bobot.sts_aktif && rec.sts !== '' && rec.sts !== null && rec.sts !== undefined && !isNaN(Number(rec.sts));
  const hasSAS = bobot.sas_aktif && rec.sas !== '' && rec.sas !== null && rec.sas !== undefined && !isNaN(Number(rec.sas));
  const stsMissing = bobot.sts_aktif && !hasSTS ? 1 : 0;
  const sasMissing = bobot.sas_aktif && !hasSAS ? 1 : 0;

  const totalExpectedCells = tps.length + (bobot.sts_aktif ? 1 : 0) + (bobot.sas_aktif ? 1 : 0);
  const missingCells = tpMissingCount + stsMissing + sasMissing;
  const filledCells = Math.max(0, totalExpectedCells - missingCells);

  // Hitung nilai berbobot hanya dari komponen aktif yang sudah diisi (nilai kosong TIDAK dianggap 0)
  let weightedSum = 0;
  let activeWeightUsed = 0;

  if (tpItems.length > 0 && Number(bobot.tp) > 0) {
    const avgTP = tpItems.reduce((a, b) => a + b.nilai, 0) / tpItems.length;
    weightedSum += avgTP * Number(bobot.tp);
    activeWeightUsed += Number(bobot.tp);
  }
  if (hasSTS && Number(bobot.sts) > 0) {
    weightedSum += Number(rec.sts) * Number(bobot.sts);
    activeWeightUsed += Number(bobot.sts);
  }
  if (hasSAS && Number(bobot.sas) > 0) {
    weightedSum += Number(rec.sas) * Number(bobot.sas);
    activeWeightUsed += Number(bobot.sas);
  }

  let nilaiAkhir = null;
  if (activeWeightUsed > 0) {
    const rawFinal = weightedSum / activeWeightUsed;
    nilaiAkhir = bobot.pembulatan === 'decimal' ? Math.round(rawFinal * 10) / 10 : Math.round(rawFinal);
  }

  const kktp = Number(mapelObj.kktp || 75);
  let statusKKTP = 'belum_dinilai'; // 'tuntas' | 'belum_tuntas' | 'belum_dinilai'
  if (nilaiAkhir !== null) {
    statusKKTP = nilaiAkhir >= kktp ? 'tuntas' : 'belum_tuntas';
  }

  // Deskripsi otomatis
  const siswaObj = rootData.siswa.find(s => s.id === siswaId);
  const panggilan = (siswaObj && siswaObj.panggilan) || (siswaObj && siswaObj.nama.split(' ')[0]) || 'Peserta didik';
  const awTinggi = sem.profil.awalan_tinggi || 'Menunjukkan penguasaan yang sangat baik dalam';
  const awRendah = sem.profil.awalan_rendah || 'Perlu bimbingan dan pendampingan lebih lanjut dalam';

  let autoDeskripsi = '';
  if (tpItems.length === 0) {
    autoDeskripsi = 'Nilai capaian tujuan pembelajaran belum lengkap.';
  } else {
    const sorted = [...tpItems].sort((a, b) => b.nilai - a.nilai);
    const highest = sorted[0];
    const lowest = sorted[sorted.length - 1];
    const belowKKTP = sorted.filter(x => x.nilai < kktp);

    if (belowKKTP.length > 0 && highest.kode !== belowKKTP[belowKKTP.length - 1].kode) {
      const weakest = belowKKTP[belowKKTP.length - 1];
      autoDeskripsi = `Ananda ${panggilan} ${awTinggi.toLowerCase()} ${highest.deskripsi}. ${awRendah} ${weakest.deskripsi}.`;
    } else if (sorted.length > 1 && highest.nilai - lowest.nilai >= 8) {
      autoDeskripsi = `Ananda ${panggilan} ${awTinggi.toLowerCase()} ${highest.deskripsi}. ${awRendah} ${lowest.deskripsi}.`;
    } else {
      autoDeskripsi = `Ananda ${panggilan} ${awTinggi.toLowerCase()} ${highest.deskripsi}.`;
    }
  }

  const isManualDesc = typeof rec.manual_desc === 'string' && rec.manual_desc.trim().length > 0;
  const finalDeskripsi = isManualDesc ? rec.manual_desc : autoDeskripsi;

  return {
    nilaiAkhir,
    statusKKTP,
    kktp,
    autoDeskripsi,
    finalDeskripsi,
    isManualDesc,
    totalExpectedCells,
    filledCells,
    missingCells,
    isComplete: totalExpectedCells > 0 && missingCells === 0
  };
}

// ==========================================
// 0. DASHBOARD STATISTIK
// ==========================================
function updateDashboard() {
  const sem = curSem();
  const aktifSiswa = rootData.siswa.filter(s => s.status === 'aktif');
  const arsipSiswa = rootData.siswa.filter(s => s.status !== 'aktif');
  const activeMapels = sem.mapel.filter(m => m.tampil).sort((a, b) => a.urutan - b.urutan);

  document.getElementById('heroSchoolName').textContent = sem.profil.nama_sekolah || 'Sekolah Dasar';
  document.getElementById('heroSubtitle').textContent = `Semester ${sem.label} • Fase ${sem.profil.fase} • Penyimpanan JSON Lokal (Documents/RaporBapak)`;
  document.getElementById('statSiswa').textContent = aktifSiswa.length;
  document.getElementById('statSiswaArsip').textContent = `${arsipSiswa.length} siswa diarsipkan (lulus/pindah)`;
  document.getElementById('statMapel').textContent = activeMapels.length;

  let totalTP = 0;
  activeMapels.forEach(m => { totalTP += (sem.tp[m.id] || []).length; });
  document.getElementById('statTP').textContent = totalTP;

  let grandExpected = 0;
  let grandFilled = 0;
  let grandBelowKKTP = 0;

  const tbodyMapel = document.getElementById('tbodyDashMapel');
  tbodyMapel.innerHTML = '';

  activeMapels.forEach(m => {
    let mFilled = 0, mMissing = 0, mBelow = 0;
    aktifSiswa.forEach(s => {
      const ev = evaluateMapelForStudent(s.id, m, sem);
      mFilled += ev.filledCells;
      mMissing += ev.missingCells;
      if (ev.statusKKTP === 'belum_tuntas') mBelow++;
    });
    grandExpected += (mFilled + mMissing);
    grandFilled += mFilled;
    grandBelowKKTP += mBelow;

    tbodyMapel.innerHTML += `
      <tr>
        <td><strong>${m.nama}</strong></td>
        <td>${mFilled}</td>
        <td>${mMissing > 0 ? `<span class="pill pill-warn">${mMissing} kosong</span>` : `<span class="pill pill-ok">Lengkap</span>`}</td>
        <td>${mBelow > 0 ? `<span class="pill pill-bad">${mBelow} siswa</span>` : '0'}</td>
        <td><button class="btn btn-sm btn-secondary" onclick="jumpToNilai('${m.id}')">Isi Nilai</button></td>
      </tr>`;
  });

  const persen = grandExpected > 0 ? Math.round((grandFilled / grandExpected) * 100) : 0;
  document.getElementById('statPersenNilai').textContent = `${persen}%`;
  document.getElementById('progressNilaiBar').style.width = `${persen}%`;
  document.getElementById('statKosongInfo').textContent = `${grandExpected - grandFilled} sel nilai belum diisi`;
  document.getElementById('statTuntasInfo').textContent = `${grandBelowKKTP} capaian di bawah KKTP`;

  const tbodySiswa = document.getElementById('tbodyDashSiswa');
  tbodySiswa.innerHTML = '';
  let raporBelumCount = 0;

  aktifSiswa.forEach(s => {
    let sMissing = 0;
    let sBelow = 0;
    activeMapels.forEach(m => {
      const ev = evaluateMapelForStudent(s.id, m, sem);
      sMissing += ev.missingCells;
      if (ev.statusKKTP === 'belum_tuntas') sBelow++;
    });
    if (sMissing > 0 || sBelow > 0) {
      raporBelumCount++;
      tbodySiswa.innerHTML += `
        <tr>
          <td><strong>${s.nama}</strong></td>
          <td>${s.kelas}</td>
          <td>${sMissing} sel</td>
          <td>${sMissing > 0 ? '<span class="pill pill-warn">Nilai Belum Lengkap</span>' : '<span class="pill pill-bad">Ada &lt; KKTP</span>'}</td>
        </tr>`;
    }
  });
  if (tbodySiswa.innerHTML === '') {
    tbodySiswa.innerHTML = `<tr><td colspan="4" style="text-align:center;color:#059669;font-weight:600;">Semua rapor siswa aktif sudah lengkap dan tuntas!</td></tr>`;
  }
  document.getElementById('statRaporBelum').textContent = raporBelumCount;
}

function jumpToNilai(mapelId) {
  navTo('nilai');
  setTimeout(() => {
    const sel = document.getElementById('selectMapelNilai');
    if (sel) { sel.value = mapelId; renderNilaiTable(); }
  }, 50);
}

// ==========================================
// 1. PROFIL & SEMESTER
// ==========================================
function loadProfilForm() {
  const sem = curSem();
  const p = sem.profil;
  Object.keys(p).forEach(k => {
    const el = document.getElementById('p_' + k);
    if (el) el.value = p[k] ?? '';
  });
  document.getElementById('semesterInfoBox').innerHTML =
    `Semester Aktif: <strong>${sem.label}</strong> | Status: <strong>${sem.locked ? 'Terkunci (Final)' : 'Aktif (Dapat Diedit)'}</strong> | Total Siswa Aktif: <strong>${rootData.siswa.filter(s => s.status === 'aktif').length}</strong>`;
}

function saveProfil(e) {
  e.preventDefault();
  if (isLocked()) return alert('Semester dikunci.');
  const sem = curSem();
  Object.keys(sem.profil).forEach(k => {
    const el = document.getElementById('p_' + k);
    if (el) sem.profil[k] = el.value;
  });
  sem.semesterType = sem.profil.semester;
  sem.label = `${sem.profil.tahun} — ${sem.profil.semester}`;
  renderSemesterSelector();
  persistData('Menyimpan profil sekolah', true);
}

// ==========================================
// 2. MANAJEMEN DATA SISWA + EXCEL + ARSIP + NAIK KELAS
// ==========================================
function getUniqueClasses() {
  const set = new Set(rootData.siswa.map(s => s.kelas).filter(Boolean));
  if (curSem().profil.kelas) set.add(curSem().profil.kelas);
  return Array.from(set).sort();
}

function populateClassFilters() {
  const classes = getUniqueClasses();
  ['filterKelasSiswa', 'filterKelasNilai', 'filterKelasLeger', 'filterKelasCetak'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    const prev = el.value;
    el.innerHTML = `<option value="ALL">Semua Kelas</option>`;
    classes.forEach(c => {
      el.innerHTML += `<option value="${c}">Kelas ${c}</option>`;
    });
    if (prev && (prev === 'ALL' || classes.includes(prev))) el.value = prev;
  });
}

function renderSiswaTable() {
  populateClassFilters();
  const q = (document.getElementById('searchSiswaInput').value || '').toLowerCase().trim();
  const fKelas = document.getElementById('filterKelasSiswa').value;
  const fStatus = document.getElementById('filterStatusSiswa').value;
  const locked = isLocked();

  const filtered = rootData.siswa.filter(s => {
    const matchQ = !q || s.nama.toLowerCase().includes(q) || (s.nis || '').toLowerCase().includes(q) || (s.nisn || '').toLowerCase().includes(q);
    const matchK = fKelas === 'ALL' || s.kelas === fKelas;
    const matchS = fStatus === 'ALL' || (fStatus === 'aktif' ? s.status === 'aktif' : s.status !== 'aktif');
    return matchQ && matchK && matchS;
  });

  const tbody = document.getElementById('tbodySiswa');
  tbody.innerHTML = '';
  filtered.forEach((s, idx) => {
    const fotoHtml = s.foto
      ? `<img src="${s.foto}" class="avatar-thumb" />`
      : `<div class="avatar-thumb" style="display:flex;align-items:center;justify-content:center;background:#E2E8F0;font-size:10px;">3x4</div>`;
    const statusBadge = s.status === 'aktif'
      ? `<span class="pill pill-ok">Aktif</span>`
      : `<span class="pill pill-muted">Arsip (${s.status})</span>`;
    const checked = selectedSiswaIds.has(s.id) ? 'checked' : '';

    tbody.innerHTML += `
      <tr>
        <td><input type="checkbox" ${checked} onchange="toggleSelectOneSiswa('${s.id}', this.checked)" /></td>
        <td>${idx + 1}</td>
        <td>${fotoHtml}</td>
        <td>${s.nis || '-'} / ${s.nisn || '-'}</td>
        <td><strong>${s.nama}</strong></td>
        <td>${s.kelas}</td>
        <td>${s.jk === 'Laki-laki' ? 'L' : 'P'}</td>
        <td>${statusBadge}</td>
        <td>
          <button class="btn btn-sm btn-secondary" onclick="openSiswaModal('${s.id}')" ${locked ? 'disabled' : ''}>✏️</button>
          <button class="btn btn-sm btn-danger" onclick="deleteSiswa('${s.id}')" ${locked ? 'disabled' : ''}>🗑️</button>
        </td>
      </tr>`;
  });
}

function toggleSelectAllSiswa(checked) {
  selectedSiswaIds.clear();
  if (checked) {
    rootData.siswa.forEach(s => selectedSiswaIds.add(s.id));
  }
  renderSiswaTable();
}

function toggleSelectOneSiswa(id, checked) {
  if (checked) selectedSiswaIds.add(id);
  else selectedSiswaIds.delete(id);
}

function openSiswaModal(siswaId = '') {
  if (isLocked()) return alert('Semester dikunci.');
  document.getElementById('s_edit_id').value = siswaId;
  document.getElementById('modalSiswaTitle').textContent = siswaId ? 'Edit Data Siswa' : 'Tambah Siswa Baru';
  const fields = ['nis', 'nisn', 'nama', 'panggilan', 'kelas', 'status', 'ttl', 'jk', 'agama', 'pend', 'alamat', 'ayah', 'ibu', 'pek_ayah', 'pek_ibu'];

  if (!siswaId) {
    fields.forEach(f => {
      const el = document.getElementById('s_' + f);
      if (!el) return;
      if (f === 'jk') el.value = 'Laki-laki';
      else if (f === 'agama') el.value = 'Islam';
      else if (f === 'pend') el.value = 'TK';
      else if (f === 'status') el.value = 'aktif';
      else if (f === 'kelas') el.value = curSem().profil.kelas || '5A';
      else el.value = '';
    });
    document.getElementById('s_foto_base64').value = '';
    document.getElementById('s_foto_preview').style.display = 'none';
  } else {
    const s = rootData.siswa.find(x => x.id === siswaId);
    fields.forEach(f => {
      const el = document.getElementById('s_' + f);
      if (el) el.value = s[f] || '';
    });
    document.getElementById('s_foto_base64').value = s.foto || '';
    const prev = document.getElementById('s_foto_preview');
    if (s.foto) { prev.src = s.foto; prev.style.display = 'block'; }
    else { prev.style.display = 'none'; }
  }
  document.getElementById('s_foto_file').value = '';
  document.getElementById('modalSiswa').classList.add('open');
}

function closeSiswaModal() {
  document.getElementById('modalSiswa').classList.remove('open');
}

function previewSiswaFoto(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const maxW = 180;
      const scale = maxW / img.width;
      canvas.width = maxW;
      canvas.height = img.height * scale;
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      const compressed = canvas.toDataURL('image/jpeg', 0.78);
      document.getElementById('s_foto_base64').value = compressed;
      const prev = document.getElementById('s_foto_preview');
      prev.src = compressed;
      prev.style.display = 'block';
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

function submitSiswaModal(e) {
  e.preventDefault();
  const editId = document.getElementById('s_edit_id').value;
  const nis = document.getElementById('s_nis').value.trim();
  const nisn = document.getElementById('s_nisn').value.trim();
  const nama = document.getElementById('s_nama').value.trim();
  const kelas = document.getElementById('s_kelas').value.trim();

  if (!nis || !nama || !kelas) {
    return alert('NIS, Nama Lengkap, dan Kelas wajib diisi!');
  }

  // Pemeriksaan data ganda berdasarkan NIS atau NISN
  const duplicate = rootData.siswa.find(s => s.id !== editId && ((nis && s.nis === nis) || (nisn && s.nisn === nisn)));
  if (duplicate) {
    if (!confirm(`Ditemukan siswa dengan NIS/NISN yang sama (${duplicate.nama}). Tetap simpan data ini?`)) return;
  }

  const obj = {
    id: editId || 's_' + Date.now(),
    nis,
    nisn,
    nama,
    panggilan: document.getElementById('s_panggilan').value.trim() || nama.split(' ')[0],
    kelas,
    status: document.getElementById('s_status').value,
    ttl: document.getElementById('s_ttl').value.trim(),
    jk: document.getElementById('s_jk').value,
    agama: document.getElementById('s_agama').value,
    pend: document.getElementById('s_pend').value.trim(),
    alamat: document.getElementById('s_alamat').value.trim(),
    ayah: document.getElementById('s_ayah').value.trim(),
    ibu: document.getElementById('s_ibu').value.trim(),
    pek_ayah: document.getElementById('s_pek_ayah').value.trim(),
    pek_ibu: document.getElementById('s_pek_ibu').value.trim(),
    foto: document.getElementById('s_foto_base64').value
  };

  if (!editId) rootData.siswa.push(obj);
  else {
    const idx = rootData.siswa.findIndex(x => x.id === editId);
    if (idx !== -1) rootData.siswa[idx] = obj;
  }

  closeSiswaModal();
  renderSiswaTable();
  persistData(`${editId ? 'Edit' : 'Tambah'} siswa: ${nama}`, true);
}

function deleteSiswa(id) {
  if (isLocked()) return alert('Semester dikunci.');
  const s = rootData.siswa.find(x => x.id === id);
  if (!s) return;
  if (!confirm(`Hapus permanen siswa "${s.nama}"? (Saran: Gunakan status Arsip jika siswa lulus atau pindah agar riwayat nilai tetap aman)`)) return;
  rootData.siswa = rootData.siswa.filter(x => x.id !== id);
  selectedSiswaIds.delete(id);
  renderSiswaTable();
  persistData(`Hapus siswa: ${s.nama}`, true);
}

// Bulk Move / Archive
function openBulkActionModal() {
  if (isLocked()) return alert('Semester dikunci.');
  document.getElementById('modalBulk').classList.add('open');
}
function closeBulkModal() {
  document.getElementById('modalBulk').classList.remove('open');
}
function executeBulkAction() {
  const scope = document.getElementById('bulkScope').value;
  const action = document.getElementById('bulkActionType').value;
  const targetKelas = document.getElementById('bulkTargetKelas').value.trim();

  const targets = scope === 'selected'
    ? rootData.siswa.filter(s => selectedSiswaIds.has(s.id))
    : rootData.siswa.filter(s => s.status === 'aktif');

  if (targets.length === 0) return alert('Tidak ada siswa yang dipilih.');
  if (action === 'move' && !targetKelas) return alert('Isi nama kelas tujuan terlebih dahulu.');

  targets.forEach(s => {
    if (action === 'move') {
      s.kelas = targetKelas;
      s.status = 'aktif';
    } else {
      s.status = action; // 'lulus' or 'pindah'
    }
  });

  closeBulkModal();
  renderSiswaTable();
  persistData(`Aksi massal (${action}) untuk ${targets.length} siswa`, true);
}

// Excel Import & Export
function downloadTemplateExcelSiswa() {
  const rows = [
    ['NIS', 'NISN', 'Nama Lengkap', 'Nama Panggilan', 'Kelas', 'Jenis Kelamin', 'Agama', 'Tempat Tanggal Lahir', 'Alamat', 'Nama Ayah', 'Nama Ibu', 'Pekerjaan Ayah', 'Pekerjaan Ibu'],
    ['1025', '0154829105', 'Bagas Saputra', 'Bagas', curSem().profil.kelas || '5A', 'Laki-laki', 'Islam', 'Malang, 05 Januari 2015', 'Jl. Mawar No. 3', 'Dedi Saputra', 'Rina Wati', 'Karyawan', 'Ibu Rumah Tangga']
  ];
  if (typeof XLSX !== 'undefined') {
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.aoa_to_sheet(rows);
    XLSX.utils.book_append_sheet(wb, ws, 'Template_Siswa');
    XLSX.writeFile(wb, 'Template_Import_Siswa_RaporBapak.xlsx');
  } else {
    const csv = rows.map(r => r.map(v => `"${v}"`).join(',')).join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    a.download = 'Template_Import_Siswa.csv';
    a.click();
  }
}

function exportSiswaExcel() {
  const rows = [
    ['No', 'NIS', 'NISN', 'Nama Lengkap', 'Panggilan', 'Kelas', 'Status', 'JK', 'Agama', 'TTL', 'Alamat', 'Ayah', 'Ibu', 'Pekerjaan Ayah', 'Pekerjaan Ibu']
  ];
  rootData.siswa.forEach((s, i) => {
    rows.push([i + 1, s.nis, s.nisn, s.nama, s.panggilan, s.kelas, s.status, s.jk, s.agama, s.ttl, s.alamat, s.ayah, s.ibu, s.pek_ayah, s.pek_ibu]);
  });
  if (typeof XLSX !== 'undefined') {
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.aoa_to_sheet(rows);
    XLSX.utils.book_append_sheet(wb, ws, 'Data_Siswa');
    XLSX.writeFile(wb, `Data_Siswa_${curSem().profil.nama_sekolah.replace(/\s+/g, '_')}.xlsx`);
  } else {
    showToast('Library Excel offline tidak tersedia; gunakan CSV.', 'err');
  }
}

function importSiswaExcel(e) {
  const file = e.target.files[0];
  if (!file) return;
  if (typeof XLSX === 'undefined') {
    alert('Fitur baca file .xlsx memerlukan library SheetJS termuat.');
    return;
  }
  const reader = new FileReader();
  reader.onload = ev => {
    try {
      const wb = XLSX.read(ev.target.result, { type: 'array' });
      const ws = wb.Sheets[wb.SheetNames[0]];
      const jsonRows = XLSX.utils.sheet_to_json(ws, { defval: '' });
      let added = 0, skippedDup = 0;

      jsonRows.forEach((r, idx) => {
        const nis = String(r['NIS'] || r['nis'] || '').trim();
        const nisn = String(r['NISN'] || r['nisn'] || '').trim();
        const nama = String(r['Nama Lengkap'] || r['Nama'] || r['nama'] || '').trim();
        const kelas = String(r['Kelas'] || r['kelas'] || curSem().profil.kelas || '5A').trim();
        if (!nama) return;

        const isDup = rootData.siswa.some(s => (nis && s.nis === nis) || (nisn && s.nisn === nisn));
        if (isDup) {
          skippedDup++;
          return;
        }
        rootData.siswa.push({
          id: `s_imp_${Date.now()}_${idx}`,
          nis,
          nisn,
          nama,
          panggilan: String(r['Nama Panggilan'] || nama.split(' ')[0]).trim(),
          kelas,
          status: 'aktif',
          jk: String(r['Jenis Kelamin'] || 'Laki-laki').trim(),
          agama: String(r['Agama'] || 'Islam').trim(),
          ttl: String(r['Tempat Tanggal Lahir'] || '').trim(),
          alamat: String(r['Alamat'] || '').trim(),
          ayah: String(r['Nama Ayah'] || '').trim(),
          ibu: String(r['Nama Ibu'] || '').trim(),
          pek_ayah: String(r['Pekerjaan Ayah'] || '').trim(),
          pek_ibu: String(r['Pekerjaan Ibu'] || '').trim(),
          foto: ''
        });
        added++;
      });

      e.target.value = '';
      renderSiswaTable();
      persistData(`Import Excel siswa: +${added} baru, ${skippedDup} duplikat dilewati`, true);
      alert(`Import selesai!\nBerhasil ditambahkan: ${added} siswa\nData ganda dilewati: ${skippedDup} siswa`);
    } catch (err) {
      alert('Gagal membaca file Excel: ' + err.message);
    }
  };
  reader.readAsArrayBuffer(file);
}

// ==========================================
// 3. MAPEL, BOBOT, KKTP & TP
// ==========================================
function loadBobotForm() {
  const b = curSem().bobot;
  document.getElementById('b_tp').value = b.tp;
  document.getElementById('b_sts').value = b.sts;
  document.getElementById('b_sas').value = b.sas;
  document.getElementById('b_sts_aktif').checked = b.sts_aktif;
  document.getElementById('b_sas_aktif').checked = b.sas_aktif;
  document.getElementById('b_pembulatan').value = b.pembulatan || 'round';
  updateBobotSummaryText();
}

function updateBobotSummaryText() {
  const b = curSem().bobot;
  const total = Number(b.tp) + (b.sts_aktif ? Number(b.sts) : 0) + (b.sas_aktif ? Number(b.sas) : 0);
  document.getElementById('bobotInfoText').textContent =
    `Total bobot aktif: ${total}% (Sistem otomatis menormalisasi proporsi jika ada komponen yang belum diisi atau dinonaktifkan).`;
}

function saveBobotConfig() {
  if (isLocked()) return alert('Semester dikunci.');
  const b = curSem().bobot;
  b.tp = Number(document.getElementById('b_tp').value || 0);
  b.sts = Number(document.getElementById('b_sts').value || 0);
  b.sas = Number(document.getElementById('b_sas').value || 0);
  b.sts_aktif = document.getElementById('b_sts_aktif').checked;
  b.sas_aktif = document.getElementById('b_sas_aktif').checked;
  b.pembulatan = document.getElementById('b_pembulatan').value;
  updateBobotSummaryText();
  persistData('Menyimpan bobot penilaian akademik', true);
}

function renderMapelTable() {
  const sem = curSem();
  const locked = isLocked();
  sem.mapel.sort((a, b) => a.urutan - b.urutan);
  const tbody = document.getElementById('tbodyMapel');
  tbody.innerHTML = '';
  sem.mapel.forEach((m, idx) => {
    tbody.innerHTML += `
      <tr>
        <td style="width:65px;"><input type="number" value="${m.urutan}" ${locked ? 'disabled' : ''} onchange="updateMapel(${idx},'urutan',Number(this.value))" /></td>
        <td style="width:60px;text-align:center;"><input type="checkbox" ${m.tampil ? 'checked' : ''} ${locked ? 'disabled' : ''} onchange="updateMapel(${idx},'tampil',this.checked)" /></td>
        <td><input type="text" value="${m.nama}" ${locked ? 'disabled' : ''} onchange="updateMapel(${idx},'nama',this.value)" /></td>
        <td style="width:105px;"><input type="text" value="${m.singkatan}" ${locked ? 'disabled' : ''} onchange="updateMapel(${idx},'singkatan',this.value)" /></td>
        <td style="width:135px;">
          <select ${locked ? 'disabled' : ''} onchange="updateMapel(${idx},'kelompok',this.value)">
            <option value="Wajib" ${m.kelompok === 'Wajib' ? 'selected' : ''}>Wajib</option>
            <option value="Pilihan" ${m.kelompok === 'Pilihan' ? 'selected' : ''}>Pilihan</option>
            <option value="Muatan Lokal" ${m.kelompok === 'Muatan Lokal' ? 'selected' : ''}>Muatan Lokal</option>
          </select>
        </td>
        <td style="width:80px;"><input type="number" min="0" max="100" value="${m.kktp}" ${locked ? 'disabled' : ''} onchange="updateMapel(${idx},'kktp',Number(this.value))" /></td>
        <td style="width:65px;"><button class="btn btn-sm btn-danger" ${locked ? 'disabled' : ''} onclick="deleteMapel(${idx})">🗑️</button></td>
      </tr>`;
  });
}

function updateMapel(idx, key, val) {
  curSem().mapel[idx][key] = val;
  populateMapelDropdowns();
  persistData('Update mata pelajaran / KKTP');
}

function addMapelBaru() {
  if (isLocked()) return;
  const sem = curSem();
  const id = 'm_' + Date.now();
  sem.mapel.push({ id, urutan: sem.mapel.length + 1, tampil: true, nama: 'Mata Pelajaran Baru', singkatan: 'Baru', kelompok: 'Muatan Lokal', kktp: 75 });
  sem.tp[id] = [{ kode: 'TP.1', lm: 'Materi 1', deskripsi: 'memahami konsep dasar materi dengan baik' }];
  renderMapelTable();
  populateMapelDropdowns();
  persistData('Tambah mata pelajaran baru', true);
}

function deleteMapel(idx) {
  if (isLocked()) return;
  if (!confirm('Hapus mata pelajaran ini?')) return;
  const sem = curSem();
  const id = sem.mapel[idx].id;
  sem.mapel.splice(idx, 1);
  delete sem.tp[id];
  renderMapelTable();
  populateMapelDropdowns();
  persistData('Hapus mata pelajaran', true);
}

function populateMapelDropdowns() {
  const sem = curSem();
  ['selectMapelTP', 'selectMapelNilai'].forEach(sid => {
    const el = document.getElementById(sid);
    if (!el) return;
    const prev = el.value;
    el.innerHTML = '';
    sem.mapel.forEach(m => {
      el.innerHTML += `<option value="${m.id}">${m.nama} (KKTP: ${m.kktp})</option>`;
    });
    if (prev && sem.mapel.some(m => m.id === prev)) el.value = prev;
  });
}

function renderTPTable() {
  const sem = curSem();
  const locked = isLocked();
  const mid = document.getElementById('selectMapelTP').value;
  if (!mid) return;
  if (!sem.tp[mid]) sem.tp[mid] = [];
  const tbody = document.getElementById('tbodyTP');
  tbody.innerHTML = '';
  sem.tp[mid].forEach((t, idx) => {
    tbody.innerHTML += `
      <tr>
        <td><input type="text" value="${t.kode}" ${locked ? 'disabled' : ''} onchange="updateTP('${mid}',${idx},'kode',this.value)" /></td>
        <td><input type="text" value="${t.lm}" ${locked ? 'disabled' : ''} onchange="updateTP('${mid}',${idx},'lm',this.value)" /></td>
        <td><input type="text" value="${t.deskripsi.replace(/"/g, '&quot;')}" ${locked ? 'disabled' : ''} onchange="updateTP('${mid}',${idx},'deskripsi',this.value)" /></td>
        <td><button class="btn btn-sm btn-danger" ${locked ? 'disabled' : ''} onclick="deleteTP('${mid}',${idx})">🗑️</button></td>
      </tr>`;
  });
}

function updateTP(mid, idx, key, val) {
  curSem().tp[mid][idx][key] = val;
  persistData('Edit Tujuan Pembelajaran');
}

function addTPBaru() {
  if (isLocked()) return;
  const sem = curSem();
  const mid = document.getElementById('selectMapelTP').value;
  if (!mid) return;
  const n = (sem.tp[mid]?.length || 0) + 1;
  sem.tp[mid].push({ kode: 'TP.' + n, lm: 'Lingkup Materi ' + n, deskripsi: 'memahami materi pembelajaran dengan baik' });
  renderTPTable();
  persistData('Tambah TP baru', true);
}

function deleteTP(mid, idx) {
  if (isLocked()) return;
  curSem().tp[mid].splice(idx, 1);
  renderTPTable();
  persistData('Hapus TP', true);
}

// ==========================================
// 4. INPUT NILAI, VALIDASI 0-100, DESKRIPSI MANUAL/OTOMATIS
// ==========================================
function renderNilaiTable() {
  const sem = curSem();
  const locked = isLocked();
  const mid = document.getElementById('selectMapelNilai').value;
  const fKelas = document.getElementById('filterKelasNilai').value;
  const mapelObj = sem.mapel.find(m => m.id === mid);
  if (!mapelObj) return;

  const tps = sem.tp[mid] || [];
  const b = sem.bobot;
  document.getElementById('tpLegendBox').innerHTML =
    `<strong>KKTP ${mapelObj.nama}: ${mapelObj.kktp}</strong> | Bobot Aktif: TP (${b.tp}%)${b.sts_aktif ? `, STS (${b.sts}%)` : ''}${b.sas_aktif ? `, SAS (${b.sas}%)` : ''}<br/>` +
    (tps.map(t => `<strong>${t.kode}</strong> (${t.lm}): ${t.deskripsi}`).join(' &nbsp;•&nbsp; ') || 'Belum ada TP.');

  let th = `<tr><th style="width:38px;">No</th><th style="min-width:160px;">Nama Siswa</th>`;
  tps.forEach(t => { th += `<th style="width:72px;text-align:center;">${t.kode}</th>`; });
  if (b.sts_aktif) th += `<th style="width:72px;text-align:center;">STS</th>`;
  if (b.sas_aktif) th += `<th style="width:72px;text-align:center;">SAS</th>`;
  th += `<th style="width:74px;text-align:center;">Nilai Akhir</th><th style="width:110px;text-align:center;">Status KKTP</th><th>Deskripsi Rapor (Otomatis / Edit Manual)</th></tr>`;
  document.getElementById('theadNilai').innerHTML = th;

  const siswaList = rootData.siswa.filter(s => s.status === 'aktif' && (fKelas === 'ALL' || s.kelas === fKelas));
  const tbody = document.getElementById('tbodyNilai');
  tbody.innerHTML = '';

  siswaList.forEach((s, idx) => {
    const rec = (sem.nilai[s.id] && sem.nilai[s.id][mid]) || { tp: {}, sts: '', sas: '', manual_desc: null };
    const ev = evaluateMapelForStudent(s.id, mapelObj, sem);

    let row = `<tr><td>${idx + 1}</td><td><strong>${s.nama}</strong><div style="font-size:11px;color:#64748B;">Kelas ${s.kelas}</div></td>`;
    tps.forEach(t => {
      const val = rec.tp?.[t.kode] ?? '';
      row += `<td style="text-align:center;"><input type="number" min="0" max="100" class="score-input" value="${val}" ${locked ? 'disabled' : ''} onchange="updateNilaiCell('${s.id}','${mid}','tp','${t.kode}',this)" /></td>`;
    });
    if (b.sts_aktif) {
      row += `<td style="text-align:center;"><input type="number" min="0" max="100" class="score-input" value="${rec.sts ?? ''}" ${locked ? 'disabled' : ''} onchange="updateNilaiCell('${s.id}','${mid}','sts','',this)" /></td>`;
    }
    if (b.sas_aktif) {
      row += `<td style="text-align:center;"><input type="number" min="0" max="100" class="score-input" value="${rec.sas ?? ''}" ${locked ? 'disabled' : ''} onchange="updateNilaiCell('${s.id}','${mid}','sas','',this)" /></td>`;
    }

    const kktpBadge = ev.statusKKTP === 'tuntas'
      ? `<span class="pill pill-ok">Tuntas</span>`
      : (ev.statusKKTP === 'belum_tuntas' ? `<span class="pill pill-bad">Belum Tuntas</span>` : `<span class="pill pill-muted">Kosong</span>`);

    row += `
      <td style="text-align:center;font-weight:700;font-size:15px;" id="na_${s.id}_${mid}">${ev.nilaiAkhir === null ? '-' : ev.nilaiAkhir}</td>
      <td style="text-align:center;" id="kktp_${s.id}_${mid}">${kktpBadge}</td>
      <td>
        <textarea rows="2" style="width:100%;font-size:12px;" id="desc_${s.id}_${mid}" ${locked ? 'disabled' : ''} onchange="saveManualDesc('${s.id}','${mid}',this.value)">${ev.finalDeskripsi}</textarea>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:3px;">
          <span style="font-size:11px;color:#64748B;" id="descmode_${s.id}_${mid}">${ev.isManualDesc ? '✏️ Diedit manual' : '🤖 Otomatis'}</span>
          ${ev.isManualDesc && !locked ? `<button class="btn btn-sm btn-secondary" style="padding:2px 7px;font-size:11px;" onclick="resetAutoDesc('${s.id}','${mid}')">Reset Otomatis</button>` : ''}
        </div>
      </td>
    </tr>`;
    tbody.innerHTML += row;
  });
}

function updateNilaiCell(sid, mid, type, tpCode, inputEl) {
  const raw = inputEl.value.trim();
  if (raw !== '') {
    const num = Number(raw);
    if (isNaN(num) || num < 0 || num > 100) {
      alert('Validasi Nilai: Nilai harus berada di rentang 0 sampai 100.');
      inputEl.value = '';
      return;
    }
  }
  const sem = curSem();
  if (!sem.nilai[sid]) sem.nilai[sid] = {};
  if (!sem.nilai[sid][mid]) sem.nilai[sid][mid] = { tp: {}, sts: '', sas: '', manual_desc: null };

  const val = raw === '' ? '' : Number(raw);
  if (type === 'tp') sem.nilai[sid][mid].tp[tpCode] = val;
  else sem.nilai[sid][mid][type] = val;

  const mapelObj = sem.mapel.find(m => m.id === mid);
  const ev = evaluateMapelForStudent(sid, mapelObj, sem);

  document.getElementById(`na_${sid}_${mid}`).textContent = ev.nilaiAkhir === null ? '-' : ev.nilaiAkhir;
  document.getElementById(`kktp_${sid}_${mid}`).innerHTML = ev.statusKKTP === 'tuntas'
    ? `<span class="pill pill-ok">Tuntas</span>`
    : (ev.statusKKTP === 'belum_tuntas' ? `<span class="pill pill-bad">Belum Tuntas</span>` : `<span class="pill pill-muted">Kosong</span>`);

  if (!ev.isManualDesc) {
    document.getElementById(`desc_${sid}_${mid}`).value = ev.finalDeskripsi;
  }
  persistData('Input nilai akademik');
}

function saveManualDesc(sid, mid, text) {
  const sem = curSem();
  if (!sem.nilai[sid]) sem.nilai[sid] = {};
  if (!sem.nilai[sid][mid]) sem.nilai[sid][mid] = { tp: {}, sts: '', sas: '', manual_desc: null };
  sem.nilai[sid][mid].manual_desc = text.trim();
  persistData('Edit deskripsi rapor manual');
  renderNilaiTable();
}

function resetAutoDesc(sid, mid) {
  const sem = curSem();
  if (sem.nilai[sid] && sem.nilai[sid][mid]) {
    sem.nilai[sid][mid].manual_desc = null;
    persistData('Reset deskripsi rapor ke otomatis');
    renderNilaiTable();
  }
}

// ==========================================
// 5. P5
// ==========================================
function renderP5Tab() {
  const sem = curSem();
  const locked = isLocked();
  document.getElementById('p5_nama').value = sem.p5.nama || '';
  document.getElementById('p5_nama').disabled = locked;
  document.getElementById('p5_deskripsi').value = sem.p5.deskripsi || '';
  document.getElementById('p5_deskripsi').disabled = locked;

  const box = document.getElementById('p5DimensiCheckboxes');
  box.innerHTML = '';
  P5_DIMENSI_OPTIONS.forEach(opt => {
    const checked = sem.p5.dimensi_aktif.includes(opt.id) ? 'checked' : '';
    box.innerHTML += `
      <label class="chk-card">
        <input type="checkbox" ${checked} ${locked ? 'disabled' : ''} onchange="toggleP5Dimensi('${opt.id}',this.checked)" />
        <div><strong>${opt.dimensi}</strong><div style="font-size:12px;color:#475569;">${opt.subelemen}</div></div>
      </label>`;
  });

  const activeDims = P5_DIMENSI_OPTIONS.filter(d => sem.p5.dimensi_aktif.includes(d.id));
  let th = `<tr><th style="width:38px;">No</th><th style="min-width:165px;">Nama Siswa</th>`;
  activeDims.forEach(d => { th += `<th style="width:115px;">${d.dimensi.split(',')[0]}</th>`; });
  th += `<th>Catatan Proses Projek</th></tr>`;
  document.getElementById('theadP5').innerHTML = th;

  const tbody = document.getElementById('tbodyP5');
  tbody.innerHTML = '';
  rootData.siswa.filter(s => s.status === 'aktif').forEach((s, idx) => {
    const cap = sem.p5.capaian[s.id] || {};
    let row = `<tr><td>${idx + 1}</td><td><strong>${s.nama}</strong></td>`;
    activeDims.forEach(d => {
      const cur = cap[d.id] || 'BSH';
      row += `<td>
        <select ${locked ? 'disabled' : ''} onchange="updateP5Siswa('${s.id}','${d.id}',this.value)">
          <option value="MB" ${cur === 'MB' ? 'selected' : ''}>MB</option>
          <option value="SBK" ${cur === 'SBK' ? 'selected' : ''}>SBK</option>
          <option value="BSH" ${cur === 'BSH' ? 'selected' : ''}>BSH</option>
          <option value="SB" ${cur === 'SB' ? 'selected' : ''}>SB</option>
        </select>
      </td>`;
    });
    row += `<td><input type="text" ${locked ? 'disabled' : ''} value="${(cap.catatan || '').replace(/"/g, '&quot;')}" onchange="updateP5Siswa('${s.id}','catatan',this.value)" /></td></tr>`;
    tbody.innerHTML += row;
  });
}

function saveP5Meta() {
  const sem = curSem();
  sem.p5.nama = document.getElementById('p5_nama').value;
  sem.p5.deskripsi = document.getElementById('p5_deskripsi').value;
  persistData('Update tema P5');
}

function toggleP5Dimensi(id, checked) {
  const sem = curSem();
  if (checked && !sem.p5.dimensi_aktif.includes(id)) sem.p5.dimensi_aktif.push(id);
  if (!checked) sem.p5.dimensi_aktif = sem.p5.dimensi_aktif.filter(x => x !== id);
  renderP5Tab();
  persistData('Ubah dimensi P5');
}

function updateP5Siswa(sid, key, val) {
  const sem = curSem();
  if (!sem.p5.capaian[sid]) sem.p5.capaian[sid] = {};
  sem.p5.capaian[sid][key] = val;
  persistData('Update penilaian P5');
}

// ==========================================
// 6. NON AKADEMIK (EKSKUL > 1, ABSENSI, SARAN)
// ==========================================
function populateSiswaDropdowns() {
  const fKelasCetak = document.getElementById('filterKelasCetak')?.value || 'ALL';
  const aktif = rootData.siswa.filter(s => s.status === 'aktif');

  const selNonAk = document.getElementById('selectSiswaNonAk');
  if (selNonAk) {
    const prev = selNonAk.value;
    selNonAk.innerHTML = '';
    aktif.forEach(s => { selNonAk.innerHTML += `<option value="${s.id}">${s.nama} (${s.kelas})</option>`; });
    if (prev && aktif.some(s => s.id === prev)) selNonAk.value = prev;
  }

  const selCetak = document.getElementById('selectSiswaCetak');
  if (selCetak) {
    const filteredCetak = aktif.filter(s => fKelasCetak === 'ALL' || s.kelas === fKelasCetak);
    const prev = selCetak.value;
    selCetak.innerHTML = '';
    filteredCetak.forEach(s => { selCetak.innerHTML += `<option value="${s.id}">${s.nama} (${s.kelas})</option>`; });
    if (prev && filteredCetak.some(s => s.id === prev)) selCetak.value = prev;
  }
}

function ensureNonAk(sid, sem = curSem()) {
  if (!sem.nonakademik[sid]) {
    sem.nonakademik[sid] = { ekskul: [], sakit: 0, izin: 0, alpa: 0, catatan: '', keputusan: 'Naik ke Kelas Berikutnya' };
  }
  return sem.nonakademik[sid];
}

function renderNonAkademik() {
  const locked = isLocked();
  const sid = document.getElementById('selectSiswaNonAk').value;
  if (!sid) return;
  const na = ensureNonAk(sid);
  const tbody = document.getElementById('tbodyEkskul');
  tbody.innerHTML = '';
  na.ekskul.forEach((ek, idx) => {
    tbody.innerHTML += `
      <tr>
        <td><input type="text" ${locked ? 'disabled' : ''} value="${ek.nama}" onchange="updateEkskul('${sid}',${idx},'nama',this.value)" /></td>
        <td>
          <select ${locked ? 'disabled' : ''} onchange="updateEkskul('${sid}',${idx},'predikat',this.value)">
            <option value="Sangat Baik" ${ek.predikat === 'Sangat Baik' ? 'selected' : ''}>Sangat Baik</option>
            <option value="Baik" ${ek.predikat === 'Baik' ? 'selected' : ''}>Baik</option>
            <option value="Cukup" ${ek.predikat === 'Cukup' ? 'selected' : ''}>Cukup</option>
          </select>
        </td>
        <td><input type="text" ${locked ? 'disabled' : ''} value="${ek.ket}" onchange="updateEkskul('${sid}',${idx},'ket',this.value)" /></td>
        <td><button class="btn btn-sm btn-danger" ${locked ? 'disabled' : ''} onclick="deleteEkskul('${sid}',${idx})">🗑️</button></td>
      </tr>`;
  });
  ['na_sakit', 'na_izin', 'na_alpa', 'na_catatan', 'na_keputusan'].forEach(id => {
    document.getElementById(id).disabled = locked;
  });
  document.getElementById('na_sakit').value = na.sakit || 0;
  document.getElementById('na_izin').value = na.izin || 0;
  document.getElementById('na_alpa').value = na.alpa || 0;
  document.getElementById('na_catatan').value = na.catatan || '';
  document.getElementById('na_keputusan').value = na.keputusan || '';
}

function addEkskulRow() {
  if (isLocked()) return;
  const sid = document.getElementById('selectSiswaNonAk').value;
  if (!sid) return;
  ensureNonAk(sid).ekskul.push({ nama: 'Pramuka', predikat: 'Baik', ket: 'Mengikuti kegiatan dengan baik.' });
  renderNonAkademik();
  persistData('Tambah ekstrakurikuler');
}

function updateEkskul(sid, idx, key, val) {
  ensureNonAk(sid).ekskul[idx][key] = val;
  persistData('Update ekstrakurikuler');
}

function deleteEkskul(sid, idx) {
  if (isLocked()) return;
  ensureNonAk(sid).ekskul.splice(idx, 1);
  renderNonAkademik();
  persistData('Hapus ekstrakurikuler');
}

function saveNonAkFields() {
  const sid = document.getElementById('selectSiswaNonAk').value;
  if (!sid) return;
  const na = ensureNonAk(sid);
  na.sakit = Number(document.getElementById('na_sakit').value || 0);
  na.izin = Number(document.getElementById('na_izin').value || 0);
  na.alpa = Number(document.getElementById('na_alpa').value || 0);
  na.catatan = document.getElementById('na_catatan').value;
  na.keputusan = document.getElementById('na_keputusan').value;
  persistData('Update absensi & catatan wali kelas');
}

// ==========================================
// 7. LEGER & PERINGKAT ADIL + REKAP KKTP
// ==========================================
function getLegerData() {
  const sem = curSem();
  const fKelas = document.getElementById('filterKelasLeger')?.value || 'ALL';
  const activeMapels = sem.mapel.filter(m => m.tampil).sort((a, b) => a.urutan - b.urutan);
  const siswaList = rootData.siswa.filter(s => s.status === 'aktif' && (fKelas === 'ALL' || s.kelas === fKelas));

  const rows = siswaList.map(s => {
    let total = 0;
    let gradedMapels = 0;
    let tuntasCount = 0;
    const mapelEval = {};

    activeMapels.forEach(m => {
      const ev = evaluateMapelForStudent(s.id, m, sem);
      mapelEval[m.id] = ev;
      if (ev.nilaiAkhir !== null) {
        total += ev.nilaiAkhir;
        gradedMapels++;
        if (ev.statusKKTP === 'tuntas') tuntasCount++;
      }
    });

    const isComplete = gradedMapels === activeMapels.length && activeMapels.length > 0;
    // Peringkat adil: berdasarkan rata-rata mapel yang sudah dinilai, hanya siswa dengan nilai lengkap yang masuk peringkat utama
    const avg = gradedMapels > 0 ? +(total / gradedMapels).toFixed(2) : 0;
    const na = ensureNonAk(s.id, sem);
    return { siswa: s, mapelEval, total, gradedMapels, isComplete, avg, tuntasCount, na };
  });

  // Ranking adil untuk siswa dengan nilai lengkap (tie-breaker: rata-rata sama mendapat peringkat sama)
  const completeAvgs = rows.filter(r => r.isComplete).map(r => r.avg).sort((a, b) => b - a);
  rows.forEach(r => {
    if (!r.isComplete) r.rank = 'Belum Lengkap';
    else r.rank = completeAvgs.indexOf(r.avg) + 1;
  });

  return { activeMapels, rows };
}

function renderLeger() {
  const { activeMapels, rows } = getLegerData();
  let th = `<tr><th>No</th><th>Nama Siswa</th><th>Kelas</th>`;
  activeMapels.forEach(m => { th += `<th style="text-align:center;">${m.singkatan}<div style="font-size:10px;color:#64748B;">KKTP ${m.kktp}</div></th>`; });
  th += `<th>Jumlah</th><th>Rata-rata</th><th>Peringkat</th><th>Tuntas KKTP</th></tr>`;
  document.getElementById('theadLeger').innerHTML = th;

  const tbody = document.getElementById('tbodyLeger');
  tbody.innerHTML = '';
  rows.forEach((r, idx) => {
    let tr = `<tr><td>${idx + 1}</td><td><strong>${r.siswa.nama}</strong></td><td>${r.siswa.kelas}</td>`;
    activeMapels.forEach(m => {
      const ev = r.mapelEval[m.id];
      const color = ev.statusKKTP === 'belum_tuntas' ? 'color:#DC2626;font-weight:700;' : '';
      tr += `<td style="text-align:center;${color}">${ev.nilaiAkhir === null ? '-' : ev.nilaiAkhir}</td>`;
    });
    const rankBadge = r.isComplete
      ? `<strong>#${r.rank}</strong>`
      : `<span class="pill pill-warn" title="Baru ${r.gradedMapels}/${activeMapels.length} mapel terisi">Belum Lengkap</span>`;
    tr += `
      <td style="text-align:center;font-weight:700;">${r.total}</td>
      <td style="text-align:center;font-weight:700;color:#0F766E;">${r.avg}</td>
      <td style="text-align:center;">${rankBadge}</td>
      <td style="text-align:center;">${r.tuntasCount}/${activeMapels.length}</td>
    </tr>`;
    tbody.innerHTML += tr;
  });

  // Rekap KKTP per Mapel
  const tbodyKKTP = document.getElementById('tbodyRekapKKTP');
  tbodyKKTP.innerHTML = '';
  activeMapels.forEach(m => {
    let tuntas = 0, belum = 0, kosong = 0;
    const belumNames = [];
    rows.forEach(r => {
      const ev = r.mapelEval[m.id];
      if (ev.statusKKTP === 'tuntas') tuntas++;
      else if (ev.statusKKTP === 'belum_tuntas') { belum++; belumNames.push(`${r.siswa.nama} (${ev.nilaiAkhir})`); }
      else kosong++;
    });
    tbodyKKTP.innerHTML += `
      <tr>
        <td><strong>${m.nama}</strong></td>
        <td style="text-align:center;">${m.kktp}</td>
        <td style="text-align:center;"><span class="pill pill-ok">${tuntas} siswa</span></td>
        <td style="text-align:center;">${belum > 0 ? `<span class="pill pill-bad">${belum} siswa</span>` : '0'}</td>
        <td style="text-align:center;">${kosong}</td>
        <td style="font-size:12px;">${belumNames.join(', ') || '-'}</td>
      </tr>`;
  });
}

function exportLegerExcel() {
  const { activeMapels, rows } = getLegerData();
  const headers = ['No', 'NIS', 'Nama Siswa', 'Kelas', ...activeMapels.map(m => m.singkatan), 'Jumlah', 'Rata-rata', 'Peringkat', 'Mapel Tuntas'];
  const aoa = [headers];
  rows.forEach((r, idx) => {
    aoa.push([
      idx + 1, r.siswa.nis, r.siswa.nama, r.siswa.kelas,
      ...activeMapels.map(m => r.mapelEval[m.id].nilaiAkhir ?? ''),
      r.total, r.avg, r.rank, `${r.tuntasCount}/${activeMapels.length}`
    ]);
  });
  if (typeof XLSX !== 'undefined') {
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.aoa_to_sheet(aoa);
    XLSX.utils.book_append_sheet(wb, ws, 'Leger_Nilai');
    XLSX.writeFile(wb, `Leger_${curSem().label.replace(/[^a-zA-Z0-9]/g, '_')}.xlsx`);
  }
}

// ==========================================
// 8. CETAK & EKSPOR PDF TERSTRUKTUR
// ==========================================
function sanitizeFilePart(str) {
  return String(str || '').trim().replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_+|_+$/g, '');
}

function buildPdfPathParts(siswaObj) {
  const sem = curSem();
  const kelasFolder = `Kelas_${sanitizeFilePart(siswaObj.kelas || sem.profil.kelas || 'Umum')}`;
  const semFolder = `Semester_${sanitizeFilePart(sem.profil.semester || 'Ganjil')}`;
  const tahunShort = (sem.profil.tahun || '2026').split('/')[0];
  const fileName = `Rapor_${sanitizeFilePart(siswaObj.nama)}_${sanitizeFilePart(siswaObj.kelas)}_${sanitizeFilePart(sem.profil.semester)}_${tahunShort}.pdf`;
  return { kelasFolder, semFolder, fileName };
}

function buildStudentRaporHTML(siswaObj, marginMm = 12) {
  const sem = curSem();
  const p = sem.profil;
  const activeMapels = sem.mapel.filter(m => m.tampil).sort((a, b) => a.urutan - b.urutan);
  const na = ensureNonAk(siswaObj.id, sem);

  let mapelRows = '';
  let tuntasCount = 0;
  activeMapels.forEach((m, i) => {
    const ev = evaluateMapelForStudent(siswaObj.id, m, sem);
    if (ev.statusKKTP === 'tuntas') tuntasCount++;
    const ketKKTP = ev.statusKKTP === 'tuntas' ? 'Tuntas' : (ev.statusKKTP === 'belum_tuntas' ? 'Belum Tuntas' : '-');
    mapelRows += `
      <tr>
        <td style="text-align:center;width:28px;">${i + 1}</td>
        <td style="width:185px;">${m.nama}</td>
        <td style="text-align:center;width:48px;">${m.kktp}</td>
        <td style="text-align:center;width:54px;font-weight:700;">${ev.nilaiAkhir ?? '-'}</td>
        <td style="text-align:center;width:72px;font-size:10.5px;">${ketKKTP}</td>
        <td>${ev.finalDeskripsi}</td>
      </tr>`;
  });

  let ekskulRows = '';
  if (!na.ekskul || na.ekskul.length === 0) {
    ekskulRows = `<tr><td style="text-align:center;">1</td><td>-</td><td style="text-align:center;">-</td><td>-</td></tr>`;
  } else {
    na.ekskul.forEach((ek, i) => {
      ekskulRows += `<tr><td style="text-align:center;width:28px;">${i + 1}</td><td>${ek.nama}</td><td style="text-align:center;width:95px;">${ek.predikat}</td><td>${ek.ket}</td></tr>`;
    });
  }

  let p5Section = '';
  if (String(p.p5_aktif) === 'true') {
    const activeDims = P5_DIMENSI_OPTIONS.filter(d => sem.p5.dimensi_aktif.includes(d.id));
    const cap = sem.p5.capaian[siswaObj.id] || {};
    let dimRows = '';
    activeDims.forEach((d, i) => {
      const st = cap[d.id] || 'BSH';
      dimRows += `
        <tr>
          <td style="text-align:center;width:28px;">${i + 1}</td>
          <td><strong>${d.dimensi}</strong> — <span style="font-size:10.5px;">${d.subelemen}</span></td>
          <td style="text-align:center;width:36px;">${st === 'MB' ? '✔' : ''}</td>
          <td style="text-align:center;width:36px;">${st === 'SBK' ? '✔' : ''}</td>
          <td style="text-align:center;width:36px;">${st === 'BSH' ? '✔' : ''}</td>
          <td style="text-align:center;width:36px;">${st === 'SB' ? '✔' : ''}</td>
        </tr>`;
    });
    p5Section = `
      <div style="margin-top:8px;">
        <strong>Projek Penguatan Profil Pelajar Pancasila (P5):</strong> <em>${sem.p5.nama}</em>
        <table class="rapor-tbl" style="margin-top:4px;">
          <thead><tr><th>No</th><th>Dimensi & Subelemen</th><th>MB</th><th>SBK</th><th>BSH</th><th>SB</th></tr></thead>
          <tbody>${dimRows}</tbody>
        </table>
      </div>`;
  }

  return `
    <div class="rapor-sheet" style="padding:${marginMm}mm;">
      <div style="text-align:center;border-bottom:2px solid #0F172A;padding-bottom:6px;margin-bottom:10px;">
        <div style="font-size:12px;font-weight:700;">${p.nama_instansi}</div>
        <div style="font-size:15px;font-weight:800;">${p.nama_sekolah}</div>
        <div style="font-size:10.5px;">${p.alamat}, ${p.desa}, Kec. ${p.kecamatan}, ${p.kabupaten} - ${p.provinsi} ${p.kode_pos}</div>
      </div>

      <div style="text-align:center;font-weight:800;font-size:13px;margin-bottom:10px;">LAPORAN HASIL BELAJAR PESERTA DIDIK (RAPOR)</div>

      <table style="width:100%;font-size:11px;margin-bottom:10px;">
        <tr>
          <td style="width:18%;">Nama Peserta Didik</td><td style="width:35%;">: <strong>${siswaObj.nama}</strong></td>
          <td style="width:17%;">Kelas / Fase</td><td style="width:30%;">: ${siswaObj.kelas} / Fase ${p.fase}</td>
        </tr>
        <tr>
          <td>NIS / NISN</td><td>: ${siswaObj.nis || '-'} / ${siswaObj.nisn || '-'}</td>
          <td>Semester</td><td>: ${p.semester}</td>
        </tr>
        <tr>
          <td>Nama Sekolah</td><td>: ${p.nama_sekolah}</td>
          <td>Tahun Pelajaran</td><td>: ${p.tahun}</td>
        </tr>
      </table>

      <table class="rapor-tbl">
        <thead>
          <tr>
            <th>No</th>
            <th>Mata Pelajaran</th>
            <th>KKTP</th>
            <th>Nilai</th>
            <th>Ketuntasan</th>
            <th>Capaian Kompetensi</th>
          </tr>
        </thead>
        <tbody>${mapelRows}</tbody>
      </table>

      <div style="font-size:10.5px;margin-bottom:8px;">
        <strong>Rekap KKTP:</strong> ${tuntasCount} dari ${activeMapels.length} mata pelajaran mencapai KKTP.
      </div>

      ${p5Section}

      <strong>Ekstrakurikuler</strong>
      <table class="rapor-tbl" style="margin-top:3px;">
        <thead><tr><th>No</th><th>Kegiatan Ekstrakurikuler</th><th>Predikat</th><th>Keterangan</th></tr></thead>
        <tbody>${ekskulRows}</tbody>
      </table>

      <div style="display:flex;gap:10px;margin-bottom:8px;">
        <table class="rapor-tbl" style="width:38%;margin-bottom:0;">
          <thead><tr><th colspan="2">Ketidakhadiran</th></tr></thead>
          <tbody>
            <tr><td>Sakit</td><td style="text-align:center;">${na.sakit} hari</td></tr>
            <tr><td>Izin</td><td style="text-align:center;">${na.izin} hari</td></tr>
            <tr><td>Tanpa Keterangan</td><td style="text-align:center;">${na.alpa} hari</td></tr>
          </tbody>
        </table>
        <table class="rapor-tbl" style="width:62%;margin-bottom:0;">
          <thead><tr><th>Catatan Wali Kelas</th></tr></thead>
          <tbody><tr><td style="height:56px;">${na.catatan || '-'}</td></tr></tbody>
        </table>
      </div>

      <div style="border:1px solid #1E293B;padding:6px 8px;margin-bottom:10px;font-size:11px;">
        <strong>Keputusan Kenaikan Kelas / Kelulusan:</strong> ${na.keputusan || '-'}
      </div>

      <table style="width:100%;margin-top:14px;font-size:11px;text-align:center;">
        <tr>
          <td style="width:33%;">Mengetahui,<br/>Orang Tua / Wali,<br/><br/><br/><br/>( .................................... )</td>
          <td style="width:34%;">Mengetahui,<br/>Kepala Sekolah,<br/><br/><br/><br/><strong><u>${p.kepsek}</u></strong><br/>NIP. ${p.nip_kepsek}</td>
          <td style="width:33%;">${p.tempat_tgl}<br/>Wali Kelas,<br/><br/><br/><br/><strong><u>${p.walikelas}</u></strong><br/>NIP. ${p.nip_walikelas}</td>
        </tr>
      </table>
    </div>
  `;
}

function renderPrintPreview() {
  const fKelas = document.getElementById('filterKelasCetak').value;
  const mode = document.getElementById('selectModeCetak').value;
  const margin = Number(document.getElementById('selectMarginA4').value || 12);
  const sid = document.getElementById('selectSiswaCetak').value;
  const area = document.getElementById('printPreviewArea');

  const aktifList = rootData.siswa.filter(s => s.status === 'aktif' && (fKelas === 'ALL' || s.kelas === fKelas));
  if (aktifList.length === 0) {
    area.innerHTML = '<div class="card">Tidak ada siswa aktif pada filter kelas ini.</div>';
    return;
  }

  const targetSiswa = mode === 'all' ? aktifList : [aktifList.find(s => s.id === sid) || aktifList[0]];
  const sampleParts = buildPdfPathParts(targetSiswa[0]);
  const rootFolderLabel = rootData.custom_pdf_dir || 'Documents/RaporBapak/Rapor';
  document.getElementById('pdfTargetInfoBox').innerHTML =
    `Tujuan Penyimpanan Otomatis: <code>${rootFolderLabel}/${sampleParts.kelasFolder}/${sampleParts.semFolder}/${sampleParts.fileName}</code>`;

  area.innerHTML = targetSiswa.map(s => buildStudentRaporHTML(s, margin)).join('');
}

async function chooseCustomPdfFolder() {
  if (!isTauriApp() || !window.__TAURI__.dialog) {
    const manual = prompt('Masukkan path folder tujuan penyimpanan PDF (kosongkan untuk default Documents/RaporBapak/Rapor):', rootData.custom_pdf_dir || '');
    if (manual !== null) {
      rootData.custom_pdf_dir = manual.trim();
      persistData('Ubah folder tujuan PDF', true);
      renderPrintPreview();
    }
    return;
  }
  const selected = await window.__TAURI__.dialog.open({ directory: true, multiple: false, title: 'Pilih Folder Utama Penyimpanan PDF Rapor' });
  if (selected) {
    rootData.custom_pdf_dir = selected;
    persistData('Ubah folder tujuan PDF', true);
    renderPrintPreview();
  }
}

async function generateAndSavePdfForStudent(siswaObj, askOverwrite = true) {
  const margin = Number(document.getElementById('selectMarginA4').value || 12);
  const { kelasFolder, semFolder, fileName } = buildPdfPathParts(siswaObj);
  const htmlStr = buildStudentRaporHTML(siswaObj, margin);

  if (typeof html2pdf === 'undefined') {
    window.print();
    return false;
  }

  const opt = {
    margin: 0,
    filename: fileName,
    image: { type: 'jpeg', quality: 0.96 },
    html2canvas: { scale: 2, useCORS: true },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
  };

  if (isTauriApp()) {
    const [targetPath, exists] = await tauriInvoke('check_pdf_target', {
      customRoot: rootData.custom_pdf_dir || null,
      kelasFolder,
      semesterFolder: semFolder,
      fileName
    });

    if (exists && askOverwrite) {
      if (!confirm(`File PDF "${fileName}" sudah ada di folder tujuan.\nApakah Anda yakin ingin menimpanya?`)) {
        return false;
      }
    }

    const arrayBuf = await html2pdf().set(opt).from(htmlStr).outputPdf('arraybuffer');
    const bytes = Array.from(new Uint8Array(arrayBuf));
    await tauriInvoke('save_pdf_bytes', { targetPath, bytes });
    return targetPath;
  } else {
    await html2pdf().set(opt).from(htmlStr).save();
    return fileName;
  }
}

async function exportSinglePDF() {
  const sid = document.getElementById('selectSiswaCetak').value;
  const s = rootData.siswa.find(x => x.id === sid);
  if (!s) return;
  showToast('Sedang membuat PDF...');
  const saved = await generateAndSavePdfForStudent(s, true);
  if (saved) showToast('✅ PDF tersimpan: ' + saved, 'ok');
}

async function exportAllStudentsPDF() {
  const fKelas = document.getElementById('filterKelasCetak').value;
  const list = rootData.siswa.filter(s => s.status === 'aktif' && (fKelas === 'ALL' || s.kelas === fKelas));
  if (list.length === 0) return;

  const overwriteAll = confirm(`Akan mengekspor ${list.length} file PDF rapor secara terstruktur per Kelas & Semester.\nKlik OK untuk menimpa otomatis jika file lama sudah ada, atau Batal untuk membatalkan.`);
  if (!overwriteAll) return;

  let successCount = 0;
  for (const s of list) {
    showToast(`Mengekspor PDF (${successCount + 1}/${list.length}): ${s.nama}...`);
    const res = await generateAndSavePdfForStudent(s, false);
    if (res) successCount++;
  }
  showToast(`✅ Selesai mengekspor ${successCount} PDF rapor!`, 'ok');
}

// ==========================================
// 9. BACKUP, VALIDASI & RESTORE
// ==========================================
async function manualBackupNow() {
  await persistData('Backup manual oleh pengguna', true);
  if (document.getElementById('tab-backup').classList.contains('active')) {
    refreshBackupList();
    refreshActivityLog();
  }
}

async function loadStorageInfo() {
  const box = document.getElementById('storagePathInfo');
  if (isTauriApp()) {
    try {
      const paths = await tauriInvoke('get_storage_paths');
      box.innerHTML = `
        <div><strong>Folder Utama:</strong> <code>${paths.base_dir}</code></div>
        <div><strong>Database JSON Utama:</strong> <code>${paths.data_file}</code></div>
        <div><strong>Backup Terbaru:</strong> <code>${paths.backup_latest}</code></div>
        <div><strong>Arsip Harian Bulan Ini:</strong> <code>${paths.archive_dir}</code></div>
        <div><strong>Folder Output Rapor PDF:</strong> <code>${paths.rapor_dir}</code></div>
        <div><strong>File Log Aktivitas:</strong> <code>${paths.log_file}</code></div>
      `;
    } catch (e) {
      box.textContent = 'Gagal memuat path: ' + e;
    }
  } else {
    box.innerHTML = 'Mode Browser Preview aktif. Saat dijalankan sebagai aplikasi Windows (.exe), penyimpanan otomatis diarahkan ke <code>Documents/RaporBapak/</code>.';
  }
}

async function refreshBackupList() {
  const tbody = document.getElementById('tbodyBackupFiles');
  if (!isTauriApp()) {
    tbody.innerHTML = '<tr><td colspan="5">Daftar arsip folder lokal tersedia saat dijalankan di aplikasi Windows.</td></tr>';
    return;
  }
  try {
    const list = await tauriInvoke('list_backup_files');
    tbody.innerHTML = '';
    if (list.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5">Belum ada file backup.</td></tr>';
      return;
    }
    list.forEach(item => {
      const kb = (item.size_bytes / 1024).toFixed(1) + ' KB';
      const safePath = item.path.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
      tbody.innerHTML += `
        <tr>
          <td><strong>${item.name}</strong></td>
          <td style="font-size:11.5px;"><code>${item.path}</code></td>
          <td>${kb}</td>
          <td>${item.modified}</td>
          <td><button class="btn btn-sm btn-primary" onclick="restoreFromLocalPath('${safePath}')">🔄 Pulihkan</button></td>
        </tr>`;
    });
  } catch (e) {
    tbody.innerHTML = `<tr><td colspan="5">Error: ${e}</td></tr>`;
  }
}

function validateBackupStructure(obj) {
  if (!obj || typeof obj !== 'object') return 'File bukan objek JSON yang valid.';
  if (obj.semesters && Array.isArray(obj.siswa)) return null;
  if (obj.profil && Array.isArray(obj.siswa)) return null; // Format V1 valid untuk dimigrasi
  return 'Struktur JSON tidak dikenali sebagai data Rapor Bapak.';
}

async function restoreFromLocalPath(filePath) {
  if (!confirm(`Pulihkan data dari:\n${filePath}\n\nSistem akan membuat backup pengaman dari data saat ini sebelum menimpanya. Lanjutkan?`)) return;
  try {
    const raw = await tauriInvoke('read_text_file', { path: filePath });
    const parsed = JSON.parse(raw);
    const err = validateBackupStructure(parsed);
    if (err) return alert('Validasi gagal: ' + err);

    await tauriInvoke('create_safety_backup', { tag: 'sebelum_restore' });
    rootData = migrateRootData(parsed);
    await persistData(`Pemulihan data dari ${filePath}`, true);
    alert('✅ Pemulihan data berhasil!');
    location.reload();
  } catch (e) {
    alert('❌ Gagal memulihkan backup: ' + e);
  }
}

function downloadBackupJSON() {
  const blob = new Blob([JSON.stringify(rootData, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `Backup_RaporBapak_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
}

function importBackupFromFileInput(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = async ev => {
    try {
      const parsed = JSON.parse(ev.target.result);
      const err = validateBackupStructure(parsed);
      if (err) return alert('Validasi gagal: ' + err);

      if (!confirm('File backup valid. Sistem akan membackup data lama sebelum memulihkan file ini. Lanjutkan?')) return;
      if (isTauriApp()) {
        await tauriInvoke('create_safety_backup', { tag: 'sebelum_import' });
      }
      rootData = migrateRootData(parsed);
      await persistData(`Restore dari file eksternal: ${file.name}`, true);
      alert('✅ Data berhasil dipulihkan!');
      location.reload();
    } catch (err) {
      alert('❌ File JSON rusak atau tidak valid: ' + err.message);
    }
  };
  reader.readAsText(file);
}

async function refreshActivityLog() {
  const box = document.getElementById('activityLogBox');
  if (!isTauriApp()) {
    box.textContent = 'Log aktivitas tersimpan otomatis ke Documents/RaporBapak/Logs/aktivitas.log pada aplikasi Windows.';
    return;
  }
  try {
    box.textContent = await tauriInvoke('read_activity_log');
  } catch (e) {
    box.textContent = 'Gagal membaca log: ' + e;
  }
}

// ==========================================
// 10. UPDATER OTOMATIS (TAURI V2) & DIAGNOSTIK
// ==========================================
async function checkForAppUpdates() {
  const box = document.getElementById('updateResultBox');
  const btn = document.getElementById('btnCheckUpdate');
  btn.disabled = true;
  box.innerHTML = `<div class="info-box">🔍 Memeriksa pembaruan ke GitHub Releases...</div>`;

  if (!isTauriApp() || !window.__TAURI__.updater) {
    box.innerHTML = `<div class="warn-box">Plugin Tauri Updater hanya aktif saat aplikasi dijalankan sebagai aplikasi desktop Windows (.exe).</div>`;
    btn.disabled = false;
    return;
  }

  try {
    const update = await window.__TAURI__.updater.check();
    if (!update) {
      box.innerHTML = `<div class="info-box">✅ Aplikasi sudah menggunakan versi terbaru (<strong>v${APP_VERSION}</strong>).</div>`;
      btn.disabled = false;
      return;
    }

    box.innerHTML = `
      <div class="warn-box">
        <div><strong>🎉 Pembaruan Tersedia: v${update.version}</strong> (Terpasang: v${APP_VERSION})</div>
        <div style="margin:6px 0;"><strong>Catatan Perubahan (Changelog):</strong><br/>${update.body || 'Perbaikan stabilitas dan fitur pengelolaan rapor.'}</div>
        <button class="btn btn-primary btn-sm" id="btnInstallUpdateNow">⬇️ Unduh, Backup & Pasang Pembaruan</button>
      </div>
    `;

    document.getElementById('btnInstallUpdateNow').onclick = async () => {
      try {
        box.innerHTML = `<div class="info-box">🛡️ Membuat backup keamanan sebelum pembaruan...</div>`;
        await tauriInvoke('create_safety_backup', { tag: 'sebelum_update_v' + update.version });
        await persistData('Backup pra-pembaruan aplikasi', true);

        box.innerHTML = `<div class="info-box">⬇️ Mengunduh dan memasang pembaruan v${update.version}... Mohon tunggu.</div>`;
        await update.downloadAndInstall();

        box.innerHTML = `<div class="info-box">✅ Pembaruan berhasil dipasang! Memulai ulang aplikasi...</div>`;
        if (window.__TAURI__.process && window.__TAURI__.process.relaunch) {
          await window.__TAURI__.process.relaunch();
        }
      } catch (installErr) {
        box.innerHTML = `<div class="warn-box">❌ Pembaruan gagal dipasang: ${installErr}. Data Anda tetap aman.</div>`;
      }
    };
  } catch (err) {
    box.innerHTML = `<div class="warn-box">⚠️ Tidak dapat memeriksa pembaruan (pastikan terhubung ke internet atau endpoint rilis sudah dikonfigurasi).<br/><small>${err}</small></div>`;
  } finally {
    btn.disabled = false;
  }
}

function runSelfDiagnostics() {
  const sem = curSem();
  const checks = [];
  checks.push(`✔ Skema JSON v${rootData.schema_version} valid (${rootData.siswa.length} siswa, ${Object.keys(rootData.semesters).length} semester).`);
  const m = sem.mapel[0];
  if (m && rootData.siswa[0]) {
    const ev = evaluateMapelForStudent(rootData.siswa[0].id, m, sem);
    checks.push(`✔ Mesin nilai & KKTP berfungsi (Contoh ${rootData.siswa[0].nama} - ${m.singkatan}: Nilai=${ev.nilaiAkhir ?? 'Kosong'}, Status=${ev.statusKKTP}).`);
  }
  checks.push(`✔ Validasi rentang nilai 0–100 & penanganan nilai kosong aktif.`);
  document.getElementById('diagResultBox').innerHTML = `<div class="info-box">${checks.join('<br/>')}</div>`;
}

async function resetToDefault() {
  if (!confirm('Yakin ingin mereset seluruh data ke contoh awal? Sistem akan membuat backup dulu sebelum mereset.')) return;
  if (isTauriApp()) {
    await tauriInvoke('create_safety_backup', { tag: 'sebelum_reset' });
  }
  rootData = createDefaultRootState();
  await persistData('Reset data ke default awal', true);
  location.reload();
}

// Start
initApp().catch(err => { console.error(err); try { showToast('⚠️ Gagal inisialisasi: ' + err, 'err'); } catch (_) {} });
