# Simulasi CAT SKD CPNS 2026

Aplikasi web simulasi ujian **Seleksi Kompetensi Dasar (SKD) CPNS 2026** berbasis **CAT BKN** yang dibangun dengan **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, dan **PostgreSQL**. Materi, struktur soal, serta nilai ambang batas (*passing grade*) mengacu pada kisi-kisi terbaru **KepmenPANRB No. 674 Tahun 2026**.

---

## Fitur Utama

- **440 Bank Soal HOTS dalam 4 Paket Bank Soal (PostgreSQL)**
  - **Simulasi Bank Soal 1 (`HOTS Standar`):** 110 soal (30 TWK, 35 TIU, 45 TKP)
  - **Simulasi Bank Soal 2 (`HOTS Menengah`):** 110 soal (30 TWK, 35 TIU, 45 TKP)
  - **Simulasi Bank Soal 3 (`HOTS Lanjutan • Sulit`):** 110 soal (30 TWK, 35 TIU, 45 TKP)
  - **Simulasi Bank Soal 4 (`HOTS Lanjutan • Sulit`):** 110 soal HOTS + lanjutan C5–C6 (30 TWK, 35 TIU, 45 TKP)
- **Mode Simulasi Lengkap & Fleksibel**
  - **Simulasi Penuh (110 Soal • 100 Menit):** Pengambilan acak lintas seluruh bank soal sesuai kuota resmi (30 TWK, 35 TIU, 45 TKP).
  - **Simulasi Mini (15 Soal • 15 Menit):** Pengambilan acak cepat (5 TWK, 5 TIU, 5 TKP) dengan ambang batas proporsional.
  - **Fokus Subtes:** Fokus TWK (30 Soal • 30 Menit), Fokus TIU (35 Soal • 30 Menit), dan Fokus TKP (45 Soal • 40 Menit).
  - **Simulasi Berdasarkan Bank Soal:** Daftar paket vertikal (`Simulasi Bank Soal 1`, `2`, `3`, `4`, dst.) yang dimuat dinamis dari PostgreSQL.
- **Pengacakan Otomatis Soal & Opsi (A–E)**
  - Setiap sesi simulasi otomatis mengambil sampel soal acak sesuai kuota subtes dan mengacak urutan pilihan jawaban A–E beserta pemetaan ulang kunci jawabannya.
  - Seluruh pembahasan ditulis berbasis substansi jawaban (tanpa rujukan huruf opsi A–E) sehingga tidak pernah *mismatch*.
- **Pembahasan Komprehensif + Cara Cepat TIU**
  - Seluruh **140 soal TIU** dilengkapi blok khusus **Cara Cepat** untuk melatih kecepatan pengerjaan CAT.
  - Soal **TIU Figural** (Analogi Gambar, Serial Gambar, & Penalaran Matriks 3×3) dirender langsung menggunakan komponen React SVG.
  - Soal **TKP** menampilkan rincian bobot poin unik **1–5** yang diurutkan dari nilai tertinggi.
- **Antarmuka Mirip CAT BKN**
  - *Countdown timer* dengan peringatan waktu kritis (`≤ 60 detik`) dan penyelesaian otomatis saat waktu habis.
  - Penanda **Ragu-ragu**, panel navigasi nomor soal berkode warna + filter cepat per subtes, serta modal konfirmasi selesai ujian.
- **Riwayat Tryout (`localStorage`)**
  - Menyimpan otomatis riwayat dan statistik progres belajar (total tryout, jumlah lulus PG, capaian tertinggi, rincian skor TWK/TIU/TKP) di browser.
- **Arsitektur Database 3NF & Server-Side Caching**
  - Skema PostgreSQL ternormalisasi bebas redundansi (`subtests`, `question_banks`, `topics`, `questions`, `question_options`).
  - *Server-side in-memory cache* dengan TTL (default 1 jam), *request coalescing* (anti *cache stampede*), dan endpoint invalidasi cache agar klik **Mulai Simulasi** tidak terus-menerus melakukan query ke PostgreSQL.

---

## Struktur & Ambang Batas SKD CPNS 2026 (Kategori Umum)

| Subtes | Jumlah Soal | Sistem Penilaian | Passing Grade Resmi | Skor Maks | Target Mini (5 Soal) |
| :--- | :---: | :--- | :---: | :---: | :---: |
| **TWK** (Tes Wawasan Kebangsaan) | 30 | Benar: `+5`, Salah/Kosong: `0` | **65** (43,3%) | 150 | `≥ 15 / 25` |
| **TIU** (Tes Intelegensia Umum) | 35 | Benar: `+5`, Salah/Kosong: `0` | **80** (45,7%) | 175 | `≥ 15 / 25` |
| **TKP** (Tes Karakteristik Pribadi) | 45 | Skala unik `1–5`, Kosong: `0` | **166** (73,8%) | 225 | `≥ 19 / 25` |
| **Total** | **110** | Wajib memenuhi PG tiap subtes | **311** | **550** | — |

**Pembaruan Kisi-Kisi 2026 yang Tercakup:**
- **TWK:** Dominan studi kasus HOTS, *Empat Konsensus Kebangsaan*, serta literasi & evaluasi informasi Bahasa Indonesia.
- **TIU:** Penalaran verbal/numerik kompleks dan **Figural Penalaran Matriks 3×3** (menggantikan tipe Ketidaksamaan).
- **TKP:** *Core Values* BerAKHLAK, **Adaptasi terhadap Perkembangan TIK (Pembaruan 2026)**, dan Anti-Radikalisme.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router + Turbopack)
- **Bahasa:** TypeScript 5
- **UI & Styling:** React 19, Tailwind CSS v4, Google Font `Inter` (`next/font/google`)
- **Database:** PostgreSQL (`pg` / `node-postgres`)
- **Seeding & Runner:** `tsx`, `dotenv`
- **Linting:** ESLint 9 (`eslint-config-next`)

---

## Struktur Direktori

```text
.
├── db/
│   ├── schema.sql                       # Skema PostgreSQL 3NF (bebas redundansi)
│   ├── setup.ts                         # Buat DB lokal + terapkan skema + seed 440 soal
│   ├── seed.ts                          # Seeder idempoten & validator integritas soal
│   └── seed-data/                       # Data 4 Bank Soal (440 soal HOTS)
│       ├── types.ts
│       ├── twk-questions.ts             # Bank 1 TWK (TWK-001..030)
│       ├── twk-questions-batch2.ts      # Bank 2 TWK (TWK-031..060)
│       ├── twk-questions-batch3.ts      # Bank 3 TWK (TWK-061..090)
│       ├── twk-questions-batch4.ts      # Bank 4 TWK (TWK-091..120)
│       ├── tiu-questions.ts             # Bank 1 TIU (TIU-001..035)
│       ├── tiu-questions-batch2.ts      # Bank 2 TIU (TIU-036..070)
│       ├── tiu-questions-batch3.ts      # Bank 3 TIU (TIU-071..105)
│       ├── tiu-questions-batch4.ts      # Bank 4 TIU (TIU-106..140)
│       ├── tkp-questions.ts             # Bank 1 TKP (TKP-001..045)
│       ├── tkp-questions-part1.ts
│       ├── tkp-questions-part2.ts
│       ├── tkp-questions-batch2-part1.ts # Bank 2 TKP (TKP-046..090)
│       ├── tkp-questions-batch2-part2.ts
│       ├── tkp-questions-batch3-part1.ts # Bank 3 TKP (TKP-091..135)
│       ├── tkp-questions-batch3-part2.ts
│       ├── tkp-questions-batch4-part1.ts # Bank 4 TKP (TKP-136..180)
│       └── tkp-questions-batch4-part2.ts
├── src/
│   ├── app/
│   │   ├── layout.tsx                   # Root layout + font Inter
│   │   ├── globals.css                  # Konfigurasi Tailwind v4 & palet warna navy
│   │   ├── page.tsx                     # Server Component utama
│   │   └── api/
│   │       ├── health/route.ts          # Status DB, ringkasan bank, & statistik cache
│   │       ├── questions/route.ts       # Ambil soal acak dari server-side cache
│   │       └── cache/invalidate/route.ts # Invalidasi & warmup cache server
│   ├── components/
│   │   ├── CatSimulator.tsx             # Pengelola state utama ujian & timer
│   │   ├── home/
│   │   │   ├── HomeScreen.tsx           # Beranda, mode simulasi, & list bank soal
│   │   │   └── TryoutHistoryPanel.tsx   # Panel statistik & riwayat localStorage
│   │   ├── exam/
│   │   │   ├── ExamScreen.tsx           # Antarmuka pengerjaan soal CAT
│   │   │   ├── NavGridPanel.tsx         # Navigasi nomor soal + filter subtes
│   │   │   └── FinishConfirmModal.tsx   # Modal konfirmasi selesai ujian
│   │   ├── figural/
│   │   │   └── FiguralSVGs.tsx          # Renderer SVG untuk Analogi, Serial, & Matriks 3×3
│   │   └── result/
│   │       ├── ResultScreen.tsx         # Ringkasan skor & status passing grade
│   │       └── DiscussionSection.tsx    # Filter pembahasan & blok Cara Cepat
│   ├── data/
│   │   └── passing-grades.ts            # Konfigurasi passing grade & durasi mode
│   ├── lib/
│   │   ├── db.ts                        # Pool koneksi singleton PostgreSQL
│   │   ├── question-cache.ts            # Server-side TTL cache + request coalescing
│   │   ├── question-repository.ts       # Query DB & sampling acak di memori server
│   │   ├── exam-utils.ts                # Pengacak Fisher-Yates, formatter, kalkulasi skor
│   │   └── history-storage.ts           # Penyimpanan riwayat tryout di localStorage
│   └── types/
│       └── exam.ts                      # Definisi tipe TypeScript
├── .env.example                         # Contoh konfigurasi environment
└── package.json
```

---

## Skema Database PostgreSQL (3NF)

Skema pada `db/schema.sql` dirancang tanpa redundansi data:

1. **`subtests`** — Metadata subtes (`TWK`, `TIU`, `TKP`), tipe penilaian (`BINARY` / `SCALE`), kuota soal penuh, passing grade, dan skor maksimal.
2. **`question_banks`** — Daftar paket bank soal (`BANK_1`, `BANK_2`, `BANK_3`, `BANK_4`), deskripsi, tingkat kesulitan (`STANDAR`, `MENENGAH`, `SULIT`), dan urutan tampil.
3. **`topics`** — Normalisasi nama topik materi yang berelasi ke `subtests(code)` (`UNIQUE(subtest_code, name)`).
4. **`questions`** — Setiap soal menyimpan `code` unik, `bank_id` (FK → `question_banks`), `topic_id` (FK → `topics`), `prompt`, `visual_json` (JSONB opsional untuk SVG), `is_svg_options`, dan `explanation`. Tidak ada duplikasi kolom `subtest` maupun `answer`.
5. **`question_options`** — 5 opsi A–E per soal dengan `points` (`0–5`), `is_correct`, dan *partial unique index* `uq_question_options_single_correct` yang menjamin setiap soal hanya memiliki satu kunci jawaban / satu opsi poin 5.

---

## Prasyarat & Cara Menjalankan Lokal

### 1. Prasyarat
- **Node.js** v20+ (disarankan v22/v24)
- **PostgreSQL** berjalan di lokal (mis. port `5432`)

### 2. Instalasi Dependensi
```bash
npm install
```

### 3. Konfigurasi Environment
Salin `.env.example` menjadi `.env.local`, lalu sesuaikan kredensial PostgreSQL lokal Anda:
```env
DATABASE_URL="postgresql://postgres:password_anda@localhost:5432/cat_cpns_2026"

# Opsional: Durasi TTL server-side cache dalam milidetik (default: 3600000 = 1 jam)
# QUESTION_CACHE_TTL_MS=3600000
```

### 4. Buat Database, Tabel, & Seed 440 Soal
```bash
npm run db:setup
```
Perintah ini otomatis membuat database `cat_cpns_2026` (jika belum ada), menerapkan `db/schema.sql`, memvalidasi integritas seluruh 440 soal, dan memasukkannya ke PostgreSQL secara idempoten.

### 5. Jalankan Server Pengembangan
```bash
npm run dev
```
Buka **`http://localhost:3000`** di browser Anda.

---

## Daftar Perintah NPM

| Perintah | Deskripsi |
| :--- | :--- |
| `npm run dev` | Menjalankan server pengembangan Next.js (`http://localhost:3000`). |
| `npm run build` | Membuat build produksi Next.js. |
| `npm run start` | Menjalankan server produksi dari hasil `npm run build`. |
| `npm run lint` | Menjalankan pemeriksaan ESLint. |
| `npm run db:setup` | Membuat database lokal (jika belum ada), menerapkan skema 3NF, dan menjalankan seeding. |
| `npm run db:seed` | Menjalankan ulang seeding soal secara idempoten (aman dijalankan berkali-kali tanpa duplikasi). |

---

## Dokumentasi API & Caching

### 1. `GET /api/health`
Memeriksa status koneksi PostgreSQL, ringkasan jumlah soal per subtes & bank soal, serta statistik *server-side cache* (`hitCount`, `missCount`, `loadedAt`, `expiresAt`, `ttlSeconds`).

### 2. `GET /api/questions`
Mengambil paket soal acak dari *server-side cache* (0 query database saat `X-Cache: HIT`).

**Query Parameters:**
- `mode`: `FULL_110` | `MINI_15` | `TWK` | `TIU` | `TKP` | `BANK`
- `bankCode`: wajib saat `mode=BANK` (contoh: `BANK_1`, `BANK_2`, `BANK_3`, `BANK_4`)

**Contoh:**
```bash
GET /api/questions?mode=FULL_110
GET /api/questions?mode=BANK&bankCode=BANK_4
```
Respons menyertakan header `X-Cache: HIT | MISS` serta field `cacheStatus` dan `cachedAt`.

### 3. `POST /api/cache/invalidate`
Membersihkan *server-side cache* setelah Anda menambahkan atau memperbarui soal di PostgreSQL tanpa perlu restart server. Tambahkan `?warmup=true` untuk langsung memuat ulang cache.

```bash
curl -X POST "http://localhost:3000/api/cache/invalidate?warmup=true"
```

---

## Cara Menambah Bank Soal Baru

1. Buat file data soal baru di `db/seed-data/` (terdiri dari 30 TWK, 35 TIU dengan `\n\nCara Cepat:`, dan 45 TKP skala 1–5; pastikan pembahasan tidak menyebut huruf opsi A–E).
2. Daftarkan bank soal baru (mis. `BANK_5`) pada `BANK_SEEDS` dan gabungkan array soalnya di `db/seed.ts`.
3. Jalankan `npm run db:seed` untuk sinkronisasi ke PostgreSQL.
4. Panggil `POST /api/cache/invalidate?warmup=true` (atau restart server) — paket **Simulasi Bank Soal 5** akan langsung muncul otomatis di halaman beranda.
