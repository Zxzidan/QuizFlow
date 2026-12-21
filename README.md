<div align="left">
  <img src="public/images/quizdot-logo.jpg" alt="Logo QuizDOT" width="72" />
</div>

# QuizDOT (QuizFlow)

Aplikasi kuis interaktif berbasis web dengan alur **satu soal per layar** (_single-question flow_), pewaktu hitung mundur berbasis _timestamp_ anti-drift, serta pemulihan sesi otomatis menggunakan `localStorage`.

Dibangun untuk **Mini Project Seleksi Magang Frontend Engineer — DOT Malang 2026 Batch 3** di atas Laravel 13, Inertia.js v3, React 19, TypeScript, dan Tailwind CSS v4, dilengkapi konfigurasi Docker produksi beserta layanan SQLite terpisah.

---

## Fitur Utama

- **Autentikasi Klien & Akun Demo**: Form login dengan validasi _inline_ (minimal 3 karakter username/email dan 4 karakter kata sandi), toggle visibilitas sandi, tombol **Isi Akun Demo**, serta konfirmasi keluar saat sesi kuis sedang aktif.
- **Integrasi Open Trivia DB (`opentdb.com`)**:
    - Mengambil soal secara dinamis dengan parameter `encode=url3986` lalu melakukan decode aman melalui `decodeURIComponent` dan pembersihan _soft hyphen_ (`\u00ad`) tanpa `dangerouslySetInnerHTML`.
    - Pengacakan opsi jawaban pilihan ganda menggunakan algoritma _Fisher-Yates_ satu kali saat respons diterima sebelum disimpan ke `localStorage`.
    - Penanganan penuh `response_code` (`0`, `1`, `2`, `5`) dan HTTP `429` dengan _cooldown_ tombol selama 5 detik serta proteksi ganda terhadap React `StrictMode`.
- **Kustomisasi Kuis**: Pilihan jumlah soal (`5`, `10`, `15`, `20`), kategori dinamis dari OpenTDB (dengan _fallback_ kategori statis), tingkat kesulitan (`Semua`, `Mudah`, `Sedang`, `Sulit`), tipe soal (`Pilihan Ganda`, `Benar / Salah`, `Campuran`), serta durasi (`2`, `5`, `10`, `15` menit atau `30 detik / soal`).
- **Alur Satu Soal per Layar & Pintasan Keyboard**:
    - Menampilkan header tetap berisi posisi soal (`Soal X dari Y`), jumlah terjawab (`Terjawab: X / Y`), _progress bar_, dan _timer_ `MM:SS`.
    - Klik opsi langsung menyimpan jawaban dan berpindah otomatis setelah jeda transisi ~250 ms dengan kunci interaksi anti _double-click_.
    - Mendukung pintasan keyboard `A`–`D` / `1`–`4` (pilihan ganda) dan `T` / `F` (benar/salah).
- **Timer Anti-Drift & Penutupan Otomatis**: Sisa waktu dihitung dari `endsAt - Date.now()` setiap `250ms` serta saat event `visibilitychange` dan `focus`. Saat waktu habis (`00:00`), sesi otomatis dikunci dan diarahkan ke halaman hasil.
- **Resume Kuis via `localStorage`**:
    - Menyimpan status autentikasi (`quizdot_auth_v1`) dan progres sesi (`quizdot_session_v1`) secara terpisah dengan validasi skema untuk mencegah _crash_ apabila data rusak.
    - Saat browser dibuka kembali sebelum `endsAt`, pengguna dapat memilih **Lanjutkan Kuis** atau **Mulai Kuis Baru**. Jika waktu sudah habis saat browser tertutup, aplikasi langsung menampilkan halaman hasil berstatus **Waktu Habis**.
- **Halaman Hasil & Pembahasan**: Menampilkan persentase akurasi, pita komposisi proporsional (Benar / Salah / Tidak dijawab), 4 kartu metrik ringkasan, serta daftar pembahasan soal yang dapat dibuka/tutup.

---

## Akun Demo

Akun demo disediakan secara konsisten pada form login maupun database aplikasi (di-_seed_ otomatis oleh `DatabaseSeeder` dan entrypoint Docker):

| Atribut              | Nilai                |
| :------------------- | :------------------- |
| **Nama**             | `Peserta Demo`       |
| **Email / Username** | `peserta@quizdot.id` |
| **Kata Sandi**       | `quizdot123`         |

Pada halaman login, klik **Isi Akun Demo** untuk mengisi kredensial secara otomatis.

---

## Tech Stack

- **Frontend**: React 19, Inertia.js v3 (`@inertiajs/react`), TypeScript, Tailwind CSS v4, Lucide React, Vite (`vite-plus`)
- **Backend / Hosting**: Laravel 13, PHP 8.4+, Laravel Wayfinder, SQLite
- **API Eksternal**: [Open Trivia DB](https://opentdb.com/)
- **Infrastruktur Kontainer**: Docker multi-stage (`php:8.4-fpm-bookworm` + Nginx + Supervisor) dan kontainer database SQLite (`python:3.12-alpine` + `sqlite3` + `sqlite-web`)

---

## Struktur Proyek

```text
├── Dockerfile                     # Build multi-stage produksi aplikasi QuizDOT
├── docker-compose.yml             # Orkestrasi service quizdot-app & quizdot-sqlite
├── docker/
│   ├── entrypoint.sh              # Migrasi, seeding akun demo, cache Laravel & Supervisor
│   ├── nginx.conf                 # Konfigurasi Nginx port 8080 & FastCGI PHP-FPM
│   ├── supervisord.conf           # Manajemen proses php-fpm dan nginx
│   └── sqlite/
│       └── Dockerfile             # Image SQLite CLI + sqlite-web UI (UID/GID 33:33)
├── database/seeders/
│   └── DatabaseSeeder.php         # Seeder idempoten untuk akun demo
├── public/images/
│   └── quizdot-logo.jpg           # Logo resmi QuizDOT & favicon
├── resources/js/
│   ├── pages/quiz-dot.tsx         # Orkestrasi state aplikasi (login/setup/quiz/result)
│   └── quiz/
│       ├── types.ts               # Definisi tipe TypeScript sesi, soal, dan statistik
│       ├── constants/
│       │   └── quizDefaults.ts    # Kunci storage, opsi kuis, fallback kategori, akun demo
│       ├── services/
│       │   └── opentdb.ts         # Integrasi OpenTDB, url3986 decode, & error mapping
│       ├── utils/
│       │   ├── quizHelpers.ts     # Kalkulasi skor, format MM:SS, sanitasi teks
│       │   └── storage.ts         # Wrapper localStorage aman (try/catch & validasi skema)
│       └── components/
│           ├── BrandLogo.tsx
│           ├── Header.tsx
│           ├── LoginView.tsx
│           ├── LogoutConfirmDialog.tsx
│           ├── ProgressBar.tsx
│           ├── QuizView.tsx
│           ├── ResultView.tsx
│           ├── ResumeModal.tsx
│           ├── SetupView.tsx
│           └── TimerBadge.tsx
└── tests/Feature/
    └── QuizDotPageTest.php        # Pengujian Inertia root route & aset logo
```

---

## Menjalankan dengan Docker

Stack Docker terdiri dari dua layanan yang berbagi volume persisten `quizdot_sqlite`:

1. Jalankan kedua kontainer:
    ```bash
    docker compose up -d --build
    ```
2. Akses layanan yang berjalan:
    - **Aplikasi QuizDOT**: `http://localhost:8088`
    - **Healthcheck Aplikasi**: `http://localhost:8088/up`
    - **SQLite Web UI**: `http://localhost:8089`
3. Mengakses SQLite CLI langsung dari dalam kontainer database:
    ```bash
    docker exec -it quizdot-sqlite sqlite3 /data/database.sqlite
    ```
4. Mengubah port host (opsional):
    ```bash
    APP_PORT=9080 SQLITE_WEB_PORT=9081 docker compose up -d
    ```

---

## Menjalankan Secara Lokal (Tanpa Docker)

### Prasyarat

- PHP `>= 8.4` (dengan ekstensi `pdo_sqlite`, `mbstring`, `openssl`, `tokenizer`)
- Composer
- Node.js `>= 22` & npm

### Langkah Setup

```bash
composer run setup
php artisan db:seed
composer run dev
```

Untuk menjalankan mode build produksi lokal:

```bash
npm run build
php artisan serve
```

---

## Pengujian & Kualitas Kode

```bash
# Menjalankan test suite Pest (PHPUnit / Laravel)
php artisan test --compact

# Memeriksa formatting & lint frontend (vite-plus)
npm run check

# Memeriksa tipe TypeScript
npm run types:check

# Memformat kode PHP dengan Laravel Pint
vendor/bin/pint --format agent
```
