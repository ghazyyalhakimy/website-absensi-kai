# Menjalankan aplikasi dengan Laragon

## 1. Pasang file aplikasi

1. Pastikan Laragon sudah terpasang, lalu buka **Menu > www** untuk membuka folder web Laragon (biasanya `C:\laragon\www`).
2. Salin seluruh file aplikasi ke folder baru bernama `absensi-kai`. Pastikan file `index.php`, `api.php`, `config.php`, `database.sql`, `script.js`, dan `styles.css` berada langsung di dalam folder tersebut.
3. Jangan membuka `index.php` dengan klik ganda atau alamat `file://`; PHP harus dijalankan melalui web server.

## 2. Jalankan web server dan database

1. Buka Laragon dan klik **Start All** (atau jalankan Apache dan MySQL secara terpisah).
2. Pastikan Apache dan MySQL berstatus aktif.
3. Jika port Apache/MySQL sedang digunakan aplikasi lain, selesaikan konflik port sebelum melanjutkan.

## 3. Buat tabel database

1. Dari menu Laragon, buka **Database** untuk menjalankan HeidiSQL, atau buka phpMyAdmin jika tersedia.
2. Hubungkan ke MySQL. Pengaturan bawaan Laragon biasanya:
   - Host: `127.0.0.1`
   - User: `root`
   - Password: kosong
   - Port: `3306`
3. Buka dan jalankan seluruh isi file `database.sql`. File tersebut membuat database `kai_absensi` beserta tabel `users` dan `attendance`.

## 4. Periksa konfigurasi PHP

Buka `config.php` dan sesuaikan nilai koneksi jika pengaturan MySQL Anda berbeda. Nilai bawaan aplikasi adalah:

```text
Host:     127.0.0.1
Database: kai_absensi
User:     root
Password: kosong
```

PHP yang dipilih Laragon harus mengaktifkan ekstensi `PDO` dan `pdo_mysql`. Jika PHP melaporkan driver MySQL tidak ditemukan, aktifkan `pdo_mysql` melalui konfigurasi PHP Laragon, lalu restart Apache.

## 5. Buka dan uji aplikasi

1. Buka `http://localhost/absensi-kai/` di browser.
2. Buat akun melalui tab **Daftar**, kemudian masuk menggunakan NIM dan password tersebut.
3. Akun, profil, pengajuan izin/sakit, dan absensi tersimpan di database MySQL. Password disimpan sebagai hash; jangan menaruh password database pada file publik.
4. Untuk scan QR dengan kamera, izinkan akses kamera pada browser. `localhost` dianggap aman untuk pengujian lokal. Pemindaian juga memerlukan koneksi internet untuk memuat pustaka `jsQR` dari CDN.

## Format QR absensi

Isi QR perlu diawali `KAI-D2-MASUK` untuk absen masuk atau `KAI-D2-PULANG` untuk absen pulang. Implementasi saat ini hanya memeriksa awalan/teks jenis QR, belum memverifikasi tanda tangan atau keaslian QR. Jangan gunakan sebagai mekanisme absensi produksi tanpa menambahkan QR bertoken yang ditandatangani dan kedaluwarsa.

## Jika terjadi masalah

- **Koneksi database gagal:** pastikan MySQL aktif, database sudah dibuat dari `database.sql`, dan kredensial pada `config.php` benar.
- **`could not find driver`:** aktifkan ekstensi PHP `pdo_mysql`, lalu restart Apache.
- **Halaman menampilkan kode PHP atau tidak memuat:** pastikan URL menggunakan `http://localhost/...` dan Apache aktif.
- **Kamera tidak dapat digunakan:** izinkan akses kamera, gunakan browser modern, dan pastikan halaman dibuka melalui `localhost` atau HTTPS.
- **Akun lama tidak muncul:** data dari versi lama yang disimpan di `localStorage` tidak dimigrasikan otomatis; daftarkan ulang akun melalui aplikasi ini.
