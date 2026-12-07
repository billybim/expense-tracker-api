# Expense Tracker API (Backend)

REST API backend untuk pencatatan pengeluaran harian, pengelolaan kategori, dan autentikasi pengguna berbasis JWT. Proyek ini dirancang agar setiap pengguna hanya dapat mengelola data pengeluaran dan kategorinya sendiri secara terisolasi dan aman.

## Teknologi yang Dipakai

- **Node.js & Express.js** — Runtime dan framework utama untuk membangun REST API.
- **PostgreSQL (`pg`)** — Basis data relasional untuk menyimpan data pengguna, kategori, dan pengeluaran.
- **JWT (`jsonwebtoken`)** — Autentikasi stateless berbasis token (`Authorization: Bearer <token>`).
- **bcrypt** — Hashing password sebelum disimpan ke database.
- **cors** — Mengatur origin frontend yang diizinkan mengakses API.
- **dotenv** — Konfigurasi lewat variabel lingkungan (`.env`).
- **ES Modules (`import` / `export`)** — Struktur modul JavaScript modern di sisi server.

## Fitur

- **Autentikasi JWT**: Registrasi dan login pengguna dengan penerbitan token JWT serta middleware pengecekan token pada endpoint privat.
- **CRUD Pengeluaran**: Tambah, lihat semua, lihat detail satu data, ubah, dan hapus pengeluaran, dilengkapi perhitungan total pengeluaran.
- **Manajemen Kategori**: Buat, lihat daftar, dan hapus kategori pengeluaran milik pengguna, termasuk validasi kepemilikan kategori saat mengaitkannya ke pengeluaran.
- **Otorisasi per User**: Setiap query akses, ubah, dan hapus data menyertakan filter kepemilikan (`user_id`) sehingga pengguna tidak dapat memanipulasi data milik pengguna lain.
- **Keamanan**: Query berparameter (mencegah SQL injection), password di-hash dengan bcrypt, validasi input di setiap endpoint, dan konfigurasi rahasia lewat `.env`.

## Struktur Folder

```
expense-tracker-api/
├── index.js                  # setup server dan pemasangan router
├── db.js                     # koneksi PostgreSQL (Pool)
├── routes/                   # daftar endpoint (auth, pengeluaran, kategori)
├── controllers/              # logika tiap endpoint
├── middleware/
│   └── auth.js               # verifikasi token JWT
├── utils/
│   └── validasi.js           # fungsi validasi input
├── .env.example              # contoh variabel lingkungan
└── package.json
```

## Cara Menjalankan Lokal

**Prasyarat:** Node.js 18+ dan PostgreSQL sudah terpasang.

1. Clone repository

```bash
git clone https://github.com/billybim/expense-tracker-api.git
cd expense-tracker-api
```

2. Pasang dependency

```bash
npm install
```

3. Salin file contoh environment, lalu isi nilainya

```bash
cp .env.example .env
```

4. Buat database di PostgreSQL (misalnya `pengeluaran_db`), lalu jalankan SQL pada bagian **Skema Database** di bawah.

5. Jalankan server

```bash
npm run dev     # mode pengembangan (nodemon)
npm start       # mode produksi
```

Server berjalan di `http://localhost:5000`.

## Variabel Lingkungan

| Variabel | Keterangan | Contoh |
|---|---|---|
| `DB_HOST` | Host database | `localhost` |
| `DB_PORT` | Port database | `5432` |
| `DB_USER` | User database | `postgres` |
| `DB_PASSWORD` | Password database | — |
| `DB_NAME` | Nama database | `pengeluaran_db` |
| `JWT_SECRET` | Kunci rahasia penandatangan token (teks acak, panjang) | — |
| `FRONTEND_URL` | Origin frontend yang diizinkan (CORS), tanpa garis miring di akhir | `http://localhost:5173` |
| `PORT` | Port server (opsional, default `5000`) | `5000` |

## Skema Database

```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  dibuat_pada TIMESTAMP DEFAULT NOW()
);

CREATE TABLE kategori (
  id SERIAL PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE
);

-- nama kategori unik per user, tidak peka huruf besar/kecil
CREATE UNIQUE INDEX kategori_user_nama_unik
ON kategori (user_id, LOWER(nama));

CREATE TABLE pengeluaran (
  id SERIAL PRIMARY KEY,
  ket VARCHAR(255) NOT NULL,
  nominal INTEGER NOT NULL CHECK (nominal > 0),
  dibuat_pada TIMESTAMP DEFAULT NOW(),
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kategori_id INTEGER REFERENCES kategori(id) ON DELETE SET NULL
);
```

Catatan relasi:
- Menghapus user ikut menghapus kategori dan pengeluarannya (`CASCADE`).
- Menghapus kategori tidak menghapus pengeluaran; `kategori_id` menjadi `NULL` (`SET NULL`).

## Daftar Endpoint

Endpoint bertanda "Ya" wajib menyertakan header `Authorization: Bearer <token>`.

### Autentikasi

| Method | Path | Login? | Fungsi |
|---|---|---|---|
| POST | `/auth/register` | Tidak | Daftar akun baru |
| POST | `/auth/login` | Tidak | Login, mengembalikan token JWT |

### Pengeluaran

| Method | Path | Login? | Fungsi |
|---|---|---|---|
| POST | `/pengeluaran` | Ya | Tambah pengeluaran (kategori opsional) |
| GET | `/pengeluaran` | Ya | Daftar semua pengeluaran milik user, beserta nama kategori |
| GET | `/pengeluaran/total` | Ya | Total nominal pengeluaran milik user |
| GET | `/pengeluaran/:id` | Ya | Detail satu pengeluaran |
| PUT | `/pengeluaran/:id` | Ya | Ubah pengeluaran (mengganti seluruh data) |
| DELETE | `/pengeluaran/:id` | Ya | Hapus pengeluaran |

### Kategori

| Method | Path | Login? | Fungsi |
|---|---|---|---|
| POST | `/kategori` | Ya | Buat kategori |
| GET | `/kategori` | Ya | Daftar kategori milik user |
| DELETE | `/kategori/:id` | Ya | Hapus kategori |

## Contoh Penggunaan

**Registrasi**

```http
POST /auth/register
Content-Type: application/json

{
  "email": "budi@mail.com",
  "password": "rahasia123"
}
```

Response `201`:

```json
{
  "pesan": "Berhasil registrasi!",
  "data": { "id": 1, "email": "budi@mail.com" }
}
```

**Login**

```http
POST /auth/login
Content-Type: application/json

{
  "email": "budi@mail.com",
  "password": "rahasia123"
}
```

Response `200`:

```json
{ "token": "eyJhbGciOiJIUzI1NiIs..." }
```

**Tambah pengeluaran**

```http
POST /pengeluaran
Authorization: Bearer <token>
Content-Type: application/json

{
  "ket": "Makan siang",
  "nominal": 25000,
  "kategori_id": 1
}
```

Response `201`:

```json
{
  "data": {
    "id": 10,
    "ket": "Makan siang",
    "nominal": 25000,
    "dibuat_pada": "2026-12-07T09:00:00.000Z",
    "user_id": 1,
    "kategori_id": 1
  }
}
```

**Lihat semua pengeluaran**

```http
GET /pengeluaran
Authorization: Bearer <token>
```

Response `200`:

```json
{
  "data": [
    {
      "id": 10,
      "ket": "Makan siang",
      "nominal": 25000,
      "dibuat_pada": "2026-12-07T09:00:00.000Z",
      "kategori_id": 1,
      "kategori": "Makanan"
    }
  ]
}
```

## Kode Status

| Kode | Arti |
|---|---|
| `200` / `201` | Berhasil / berhasil dibuat |
| `400` | Input tidak valid (validasi gagal) |
| `401` | Token tidak ada, tidak valid, atau kedaluwarsa; atau email/password salah |
| `404` | Data tidak ditemukan, atau bukan milik user yang login |
| `409` | Konflik data (email atau nama kategori sudah ada) |
| `500` | Kesalahan di sisi server |

## Catatan Desain

- **Otorisasi di level aplikasi**: foreign key hanya memastikan kategori itu ada, bukan siapa pemiliknya. Karena itu, setiap `kategori_id` yang dikirim client dicek kepemilikannya sebelum disimpan.
- **Respons `404` untuk data milik orang lain**: server tidak membedakan "tidak ada" dan "bukan milikmu", agar id milik user lain tidak bisa ditebak.
- **Pesan login seragam**: email tidak terdaftar dan password salah dibalas dengan pesan yang sama untuk mengurangi risiko user enumeration.
- **Token berlaku 1 hari**: JWT bersifat stateless sehingga tidak bisa dicabut sebelum kedaluwarsa. Untuk produksi, umur token dapat diperpendek dan dipasangkan dengan refresh token.

## Rencana Pengembangan

- Frontend React (`expense-tracker-web`)
- Filter pengeluaran berdasarkan tanggal dan kategori
- Rate limiting pada endpoint login
- Deploy dan dokumentasi URL produksi