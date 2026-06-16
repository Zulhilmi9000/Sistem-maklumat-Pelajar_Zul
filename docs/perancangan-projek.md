# Perancangan Projek

## Carta Gantt Ringkas
| Aktiviti | Hari 1 | Hari 2 | Hari 3 | Hari 4 | Hari 5 |
|---|---|---|---|---|---|
| Analisis Keperluan | / | | | | |
| Reka Bentuk UI | / | / | | | |
| Pembangunan HTML/CSS | | / | / | | |
| Integrasi API & Validation | | | / | / | |
| Testing, GitHub, Deploy | | | | / | / |

## Use Case
Aktor: Pelajar / Pengguna
- Daftar akaun
- Log masuk
- Cari maklumat pelajar
- Papar data daripada API

Aktor: Sistem
- Validasi input
- Hantar data POST ke API
- Dapatkan data GET daripada API
- Papar mesej ralat

## Site Map
- Utama
- Daftar
- Log Masuk
- Carian

## Senario Aliran Pengguna
1. Pengguna membuka halaman Utama.
2. Pengguna pergi ke halaman Daftar dan mengisi maklumat.
3. Sistem membuat validation dan POST data ke API.
4. Sistem menyimpan data dalam localStorage.
5. Pengguna log masuk menggunakan email dan kata laluan.
6. Pengguna pergi ke halaman Carian.
7. Sistem memaparkan data API dan data daftar tempatan.
