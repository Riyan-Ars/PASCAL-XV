# PASCAL XV

Portal informasi dan pendaftaran resmi **PASCAL XV (Parade of Art, Science and Religion)** — kompetisi tahunan pelajar tingkat SMP/MTs, SMA/MA/SMK, serta kategori Umum yang diselenggarakan oleh **SMAN 10 Fajar Harapan Banda Aceh**.

Tema penyelenggaraan tahun ini adalah *Wonderful Indonesia - Cultural* dengan rangkaian kegiatan berlangsung pada **12 Desember 2026 – 25 Januari 2027**.

## Arsitektur & Teknologi

- **Framework**: Next.js 16 (App Router) & React 19
- **Bahasa**: TypeScript 5
- **Styling**: Tailwind CSS v4
- **Animasi**: Framer Motion
- **PWA / Offline Cache**: Serwist (`@serwist/next`)

## Struktur Direktori

```text
.
├── public/
│   ├── audio/              # Musik latar resmi Nusantara
│   ├── docs/               # Berkas PDF resmi (Buku Juknis, Susunan Acara, Orisinalitas)
│   ├── icons/              # Ikon manifest PWA
│   ├── images/             # Aset gambar & logo resmi PASCAL XV
│   └── manifest.json
├── src/
│   ├── app/
│   │   ├── api/dokumen/    # Route handler unduhan & pratinjau berkas PDF/PNG
│   │   ├── ~offline/       # Halaman fallback saat perangkat luring
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── sw.ts           # Konfigurasi service worker Serwist
│   ├── components/
│   │   ├── layout/         # Navbar, Footer, dan SplashScreen
│   │   ├── sections/       # Hero, Lomba, Timeline, Dokumen, FAQ, dan Community
│   │   └── ui/             # Ornamen vektor Nusantara
│   └── data/
│       ├── event.ts        # Konfigurasi jadwal timeline, berkas dokumen, FAQ, & komunitas
│       └── lomba.ts        # Data 29 cabang lomba beserta link pendaftaran & juknis
└── next.config.ts
```

## Panduan Pembaruan Konten

Seluruh data acara dipisahkan dari komponen tampilan agar panitia dapat memperbarui informasi tanpa mengubah kode antarmuka:

- **Cabang Lomba, Link Google Form, & Juknis per Lomba**: ubah daftar `DAFTAR_LOMBA` pada `src/data/lomba.ts`.
- **Jadwal Timeline**: ubah rentang waktu ISO WIB (`mulai` dan `selesai`) pada `TIMELINE_PASCAL` di `src/data/event.ts`. Status fase (*Tahap Berikutnya*, *Sedang Berjalan*, dan *Selesai*) dihitung otomatis berdasarkan waktu berjalan.
- **Berkas Unduhan Resmi**: ganti file PDF pada `public/docs/` atau sesuaikan daftarnya di `DOKUMEN_PASCAL` (`src/data/event.ts`) serta `src/app/api/dokumen/[slug]/route.ts`.
- **Tautan Komunitas WhatsApp & Rekap**: sesuaikan `KOMUNITAS_PASCAL` dan `SPREADSHEET_PENDAFTARAN` di `src/data/event.ts`.

## Pengembangan Lokal

Pastikan Node.js 20+ telah terpasang, kemudian jalankan:

```bash
npm install
npm run dev
```

Aplikasi dapat diakses melalui `http://localhost:3000`.

Untuk memeriksa kualitas kode dan menjalankan *build* produksi:

```bash
npm run lint
npm run build
```

---

Panitia Pelaksana PASCAL XV — SMAN 10 Fajar Harapan Banda Aceh.  
Developed by **Rynars**.
