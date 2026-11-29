# OpenJob RESTful API v1

Express.js + PostgreSQL. Autentikasi JWT (access + refresh token), validasi Joi, migrasi `node-pg-migrate`.

## Menjalankan
```bash
npm install
# 1. buat database PostgreSQL, 2. sesuaikan .env (lihat .env.example)
npm run migrate up      # jalankan migrasi
npm run start:dev       # server (nodemon) -> http://HOST:PORT
```
Postman: import collection & environment OpenJob, pastikan variabel `port` sesuai `PORT` di `.env`.
Jalankan koleksi pada database **kosong** (user `john@example.com` didaftarkan oleh test).

## Environment (.env)
`HOST`, `PORT`, `PGUSER`, `PGPASSWORD`, `PGDATABASE`, `PGHOST`, `PGPORT`,
`ACCESS_TOKEN_KEY`, `REFRESH_TOKEN_KEY`, `ACCESS_TOKEN_AGE` (detik, default 10800 = 3 jam), `REFRESH_TOKEN_AGE`.

## Struktur
- `migrations/` – migrasi bertimestamp (users, authentications, companies, categories, jobs, applications, bookmarks)
- `src/middlewares/` – `auth` (JWT), `validate` (Joi), `errorHandler`
- `src/validators/` – skema Joi · `src/services/` – query database · `src/routes/` – endpoint
- `ERD-OpenJob-versi-1.png` – ERD (sumber: `ERD-OpenJob-versi-1.mmd`)

## Catatan perilaku
- Response: `{ "status": "success|failed", "message"?, "data"? }`.
- `GET /jobs?title=&company-name=` – pencarian partial, case-insensitive; parameter kosong diabaikan.
- Job `status`: `open` | `close` (`closed` diterima & dinormalisasi ke `close`).
- `POST /applications`: `user_id` (opsional) harus sama dengan user pada token, jika tidak → 403.
- Duplikat lamaran / bookmark (user+job sama) → 409. Email sudah terdaftar → 400.
