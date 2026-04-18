# PRD — Project Requirements Document

## 1. Overview
Pemilik bisnis mengoperasikan 12 toko/agen dan saat ini pencatatan omset penjualan harian (baik *cashless* maupun *non-cashless*) dilakukan secara manual oleh admin operasional ke dalam Google Sheets. Masalah utama saat ini adalah sulitnya melihat rangkuman performa secara keseluruhan dan melakukan perbandingan performa antar bulan dari data mentah di *spreadsheet*. 

Tujuan dari aplikasi ini adalah membangun sebuah Web & Mobile Dashboard terpusat yang secara otomatis menarik data dari Google Sheets. Dashboard ini akan memberikan visualisasi yang mudah dipahami bagi Pemilik dan Manajer untuk memantau omset total, membandingkan penjualan bulanan, dan memantau performa masing-masing toko secara *real-time*.

## 2. Requirements
- **Integrasi Data Sumber:** Sistem harus bisa membaca data dari Google Sheets via API. Format spreadsheet memiliki 1 *sheet* (tab) untuk masing-masing dari 12 toko.
- **Daftar Toko:** Mendukung monitoring 12 toko secara spesifik: *Agen, Implant GLC 2 Jetcom, Implant GLC 3 Glam, Implant GLC 4 Jetcom, Implant GLC 5 Svarga, Implant GLC 6 Roaming Koper, Implant GLC 7 Advan, Implant GLC 9 Somethinc, Implant GLC 10 True to Skin, Implant GLC 11 Pempes, Corp Agent Mganik, Corporate Agen Aslius*.
- **Kategori Penjualan:** Data penjualan harus dipisah menjadi 2 kategori utama: *Cashless* dan *Non-Cashless*.
- **Akses Pengguna:** Mendukung peran (*roles*) berbasis akses untuk Pemilik (Owner) dan Manajer.
- **Platform:** Responsif untuk digunakan di Web Dashboard (Laptop/PC) dan Mobile (Smartphone).

## 3. Core Features
- **Single Master Dashboard:** Satu halaman utama yang merangkum *Omset Total*, *Jumlah Order*, dan pembagian persentase *Cashless vs Non-Cashless* secara otomatis.
- **Monthly Comparison Chart:** Grafik visual (diagram batang/garis) yang menampilkan perbandingan omset penjualan dari bulan ke bulan untuk melihat tren naik/turun.
- **Store Performance Leaderboard:** Tabel atau grafik peringkat untuk melihat performa dari ke-12 toko (toko mana yang memiliki omset tertinggi dan terendah bulan ini).
- **Advanced Filtering:** Kemampuan untuk memfilter data berdasarkan *Rentang Waktu* (Harian/Bulanan/Tahunan) dan berdasarkan *Nama Toko* tertentu.
- **Auto-Sync Google Sheets:** Fitur sinkronisasi *real-time* atau berkala agar setiap kali admin mengupdate data di spreadsheet, dashboard langsung menampilkan angka terbaru tanpa perlu input ulang.

## 4. User Flow
1. **Flow Admin Toko (Input Data):** Admin membuka Google Sheets → Memilih tab (*sheet*) toko yang sesuai → Menginput nominal omset *cashless*, omset *non-cashless*, dan jumlah order pada tanggal hari tersebut → Otomatis tersimpan di Google.
2. **Flow Pemilik/Manajer (Monitoring):** Pemilik login ke aplikasi Dashboard → Membuka halaman utama → Sistem menarik data terbaru dari Google Sheets secara *background* → Pemilik melihat total omset hari ini/bulan ini → Pemilik menggunakan filter untuk melihat detail toko *Implant GLC 9 Somethinc* → Pemilik melihat grafik perbandingan bulan lalu vs bulan ini → Logout.

## 5. Architecture
Aplikasi ini menggunakan arsitektur web modern di mana aplikasi backend secara berkala atau secara langsung (saat diakses) mengambil data dari Google Sheets API, lalu mengolahnya untuk disajikan ke Dashboard frontend. Admin tidak perlu berinteraksi dengan aplikasi dashboard untuk input data, mereka tetap menggunakan Google Sheets seperti biasa.

```mermaid
sequenceDiagram
    autonumber
    participant Admin as Admin Toko
    participant Sheets as Google Sheets
    participant Backend as Backend System
    participant DB as App Database (Cache)
    participant User as Pemilik / Manajer

    Admin->>Sheets: Mengisi data penjualan harian di tiap Tab/Sheet
    User->>Backend: Login & membuka halaman Dashboard
    Backend->>Sheets: Request data terbaru melalui Google Sheets API
    Sheets-->>Backend: Mengirim data mentah 12 toko
    Backend->>DB: Menyimpan/Update data untuk performa load yang cepat
    Backend->>Backend: Kalkulasi omset agregat & perbandingan bulanan
    Backend-->>User: Menampilkan Grafik dan Data di Layar (Web/Mobile)
```

## 6. Database Schema
Walaupun sumber data utama adalah Google Sheets, aplikasi tetap membutuhkan database internal minimalis untuk manajemen pengguna (*login*) dan melakukan *caching* (penyimpanan sementara) data penjualan agar dashboard dapat memuat (*load*) data lebih cepat dan tidak terkena limitasi *request* berlebih dari Google API.

**Tabel Penjelasan:**
- `users`: Menyimpan data Pemilik dan Manajer untuk akses masuk (login) ke dashboard.
- `stores`: Menyimpan daftar ke-12 nama toko dan referensi nama tab-nya di Google Sheets.
- `daily_sales`: Menyimpan rekapan harian hasil tarikan dari Google Sheets agar mudah dikalkulasi menjadi laporan bulanan oleh aplikasi.

```mermaid
erDiagram
    USERS {
        string id PK "ID unik user"
        string email "Email untuk login"
        string name "Nama pengguna"
        string role "Role (Pemilik/Manajer)"
    }
    
    STORES {
        string id PK "ID unik toko"
        string name "Nama toko (contoh: Implant GLC 7 Advan)"
        string sheet_tab_name "Nama tab di dalam file Spreadsheet"
    }

    DAILY_SALES {
        string id PK "ID unik rekapan harian"
        string store_id FK "Relasi ke tabel stores"
        date date "Tanggal penjualan"
        int total_orders "Jumlah transaksi/order hari itu"
        decimal cashless_amount "Nominal pendapatan cashless"
        decimal non_cashless_amount "Nominal pendapatan non-cashless"
    }

    STORES ||--o{ DAILY_SALES : "memiliki data"
```

## 7. Tech Stack
Berikut adalah rekomendasi teknologi modern yang efisien, berbiaya rendah (bahkan bisa gratis), dan cepat dikembangkan:

- **Frontend:** Next.js (React Framework) — Sangat optimal untuk responsivitas Web dan Mobile Browser.
- **UI & Styling:** Tailwind CSS + shadcn/ui — Untuk membuat antarmuka dashboard yang bersih, profesional, dan cepat.
- **Charts Library:** Recharts / Tremor — Pustaka khusus react untuk membuat grafik perbandingan bulanan yang cantik.
- **Backend:** Next.js API Routes (terintegrasi di dalam frontend/Fullstack Next.js).
- **3rd Party API:** Google Sheets API — Untuk menarik data sumber dari *spreadsheet*.
- **Database:** SQLite (menggunakan Turso Serverless SQLite agar ringan dan cepat).
- **ORM:** Drizzle ORM — Untuk komunikasi yang aman antara backend dan database SQLite.
- **Auth:** Better Auth — Pengelolaan sesi login yang aman untuk Pemilik dan Manajer.
- **Deployment:** Vercel — Hosting paling optimal dan gratis untuk tahap awal pengelolaan aplikasi Next.js.