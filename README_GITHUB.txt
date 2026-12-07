PANDUAN DEPLOY KE GITHUB PAGES — SOSMEDPULSE MDS COMMAND HUB

1. Mengapa sebelumnya gagal/bermasalah saat di-upload ke GitHub?
   - File ZIP hasil unduhan belum diekstrak (GitHub Pages membaca file di dalam folder repository, bukan file .zip mentah).
   - Ada file bernama 'index (24).html' atau 'dashboard (1).html' jika diunduh berulang — GitHub Pages WAJIB menemukan file bernama persis 'index.html' di root repository.
   - Firebase Authentication kadang memblokir domain baru GitHub Pages (*.github.io) jika domain tersebut belum ditambahkan ke Authorized Domains di Firebase Console.

2. Langkah Upload Benar ke GitHub Pages:
   - Ekstrak 'sosmedpulse_mds_commandhub.zip' ke satu folder.
   - Pastikan di dalam folder tersebut ada file persis:
     * index.html
     * dashboard.html
     * input.html
     * users.html
     * config.js
     * .nojekyll
   - Buka repository di GitHub -> klik 'Add file' -> 'Upload files' -> tarik semua file tadi (jangan tarik foldernya saja, tarik isi file-nya langsung ke root repo) -> klik 'Commit changes'.
   - Masuk ke menu 'Settings' -> 'Pages' -> pada bagian 'Branch', pilih 'main' dan '/ (root)' -> klik 'Save'.
   - Tunggu 1–2 menit hingga muncul link 'https://<username>.github.io/<nama-repo>/'.

3. Wajib Cek di Firebase Console (Jika Login Gagal di Link GitHub):
   - Buka Firebase Console -> Project 'report-weekly-sosmed-sum-2'.
   - Masuk ke 'Authentication' -> tab 'Settings' -> 'Authorized domains'.
   - Klik 'Add domain' dan masukkan '<username>.github.io' (tanpa https://).
