PANDUAN DEPLOY KE GITHUB PAGES — SOSMEDPULSE MDS COMMAND HUB

1. Cara Upload ke GitHub Pages:
   - Ekstrak file 'sosmedpulse_mds_commandhub_fixed.zip' ke satu folder.
   - Pastikan di dalam folder tersebut ada file persis:
     * index.html
     * dashboard.html
     * input.html
     * users.html
     * config.js
     * .nojekyll
   - Buka repository di GitHub -> klik 'Add file' -> 'Upload files' -> tarik semua isi file tersebut langsung ke root repo -> klik 'Commit changes'.
   - Masuk ke menu 'Settings' -> 'Pages' -> pada bagian 'Branch', pilih 'main' dan '/ (root)' -> klik 'Save'.
   - Tunggu 1-2 menit hingga muncul link 'https://<username>.github.io/<nama-repo>/'.

2. Wajib Cek di Firebase Console:
   - Buka Firebase Console -> Project 'report-weekly-sosmed-sum-2'.
   - Masuk ke 'Authentication' -> tab 'Settings' -> 'Authorized domains'.
   - Klik 'Add domain' dan masukkan '<username>.github.io' (tanpa https://).
