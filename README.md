# Sistem Maklumat Pelajar

Prototaip aplikasi web responsif untuk tugasan amali.

## Fungsi utama
- Halaman Utama, Daftar, Log Masuk dan Carian.
- Daftar: pengguna isi Nama + E-mel, data dihantar melalui POST ke JSONPlaceholder dan disimpan dalam localStorage.
- Username daftar dijana automatik daripada nama pertama.
- Login: pengguna isi Username + E-mel. Sistem akan semak padanan dengan data API JSONPlaceholder dan data tempatan.
- Carian: paparkan data daripada API dan data daftar tempatan.
- Validation, Fetch API, try/catch dan mesej ralat mesra pengguna.
- Vitest, coverage dan GitHub Actions CI disediakan.

## Contoh login API berjaya
Username: Delphine  
E-mel: Chaim_McDermott@dana.io

## Cara jalankan
Buka `index.html` menggunakan Live Server di Visual Studio Code.

## Testing
```bash
npm install
npm test
npm run coverage
```
