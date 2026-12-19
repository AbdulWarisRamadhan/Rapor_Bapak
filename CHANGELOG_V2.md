# Changelog V2 (Perbaikan Build & Aplikasi)
- Memperbaiki skema `src-tauri/tauri.conf.json` (Tauri v2) dan `frontendDist` ke `../docs`.
- Mengganti ikon placeholder korup dengan PNG RGBA (32x32, 128x128, 256x256) dan `icon.ico` multi-resolusi valid.
- Menambahkan auto-backup JSON ke folder `AppData` Windows via command Tauri.
- Merapikan workflow GitHub Actions `.github/workflows/build-windows.yml`.
- V2.1: Library xlsx/html2pdf kini lokal (docs/vendor) dan dimuat defer; menu memakai event delegation + penanganan error agar tetap bisa diklik.
- V2.2: Perintah Rust dibuat async (tidak membekukan jendela di thread UI) dan fsync hanya untuk file utama.
- V2.3: JS aplikasi ditanam inline di docs/index.html (hasil build-web.js, target ES2017) agar tidak bergantung pada file app.js terpisah; csp dinonaktifkan eksplisit. Sumber: web-src/.
- V2.4: Memperbaiki penyebab menu mati: variabel isTauri bentrok dengan global isTauri milik Tauri v2 (SyntaxError). Diganti isTauriApp.
