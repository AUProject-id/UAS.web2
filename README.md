# DapurKita - Platform Berbagi Resep Makanan Tradisional Nusantara

DapurKita adalah aplikasi Web App Full-Stack yang dirancang khusus untuk mempermudah masyarakat dalam berbagi, mencari, dan mendokumentasikan resep makanan tradisional khas Nusantara. Aplikasi ini juga dilengkapi dengan fitur interaksi komentar antar pengguna di setiap resep. Proyek ini dibangun untuk memenuhi kriteria Ujian Akhir Semester (UAS) mata kuliah Pemrograman Web 2 di Universitas Teknologi Bandung.

Spesifikasi Teknologi
- Frontend: React.js (Vite)
- Backend: Node.js (Express.js) & Sequelize ORM
- Database: PostgreSQL

---

Panduan Langkah demi Langkah Menjalankan Aplikasi di Lokal

Ikuti petunjuk di bawah ini untuk memasang dan menjalankan aplikasi **DapurKita** di perangkat lokal Anda.

Prasyarat Sistem
Sebelum memulai, pastikan perangkat Anda sudah terinstal aplikasi berikut:
- Node.js (Versi 16 atau terbaru)
- PostgreSQL (Sudah dalam keadaan aktif/running)

---

Langkah 1: Persiapan Database (PostgreSQL)
Aplikasi backend membutuhkan database kosong untuk melakukan sinkronisasi tabel secara otomatis melalui Sequelize ORM.

1. Buka terminal perangkat Anda (atau terminal di VS Code).
2. Jalankan perintah berikut untuk membuat database baru bernama `dapurkita_db`:
   ```bash
   createdb dapurkita_db
(Alternatif: Anda juga bisa membuat database baru secara visual melalui aplikasi pgAdmin dengan nama dapurkita_db).

Langkah 2: Menjalankan Server Backend
Buka terminal baru di VS Code, lalu masuk ke dalam folder backend:

Bash
cd backend
Pastikan file konfigurasi lingkungan bernama .env sudah ada di dalam folder backend dengan isi sebagai berikut (sesuaikan DB_USER dengan username PostgreSQL Mac Anda):

Cuplikan kode
PORT=8000
DB_NAME=dapurkita_db
DB_USER=user
DB_PASSWORD=
DB_HOST=127.0.0.1
DB_DIALECT=postgres
Jalankan perintah di bawah ini untuk mengaktifkan server Node.js:

Bash
node server.js
Jika berhasil, terminal akan memunculkan pesan sukses sinkronisasi tabel database dan server akan berjalan aktif di port http://localhost:8000.

Langkah 3: Menjalankan Server Frontend
Buka jendela terminal baru (split terminal atau tab baru di VS Code), kemudian masuk ke dalam folder frontend:

Bash
cd frontend
Jalankan perintah berikut untuk mengaktifkan server development React berbasis Vite:

Bash
npm run dev
Terminal akan menampilkan tautan lokal aplikasi Anda (biasanya berjalan di alamat http://localhost:5173 atau http://localhost:5174).

Buka browser  (misalnya Google Chrome), lalu akses tautan tersebut untuk mulai menguji coba aplikasi.
