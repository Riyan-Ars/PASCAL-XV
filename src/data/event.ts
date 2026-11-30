export interface TimelineItem {
  fase: string;
  tanggal: string;
  judul: string;
  deskripsi: string;
  status: "active" | "upcoming";
}

export interface FaqItem {
  pertanyaan: string;
  jawaban: string;
}

export const TIMELINE_PASCAL: TimelineItem[] = [
  {
    fase: "Fase 01",
    tanggal: "1 – 20 Januari 2027",
    judul: "Pembukaan Pendaftaran & Unduh Juknis",
    deskripsi:
      "Pendaftaran seluruh cabang lomba dibuka secara daring melalui Google Form resmi PASCAL XV. Peserta wajib membaca Juknis masing-masing cabang.",
    status: "active",
  },
  {
    fase: "Fase 02",
    tanggal: "25 Januari 2027",
    judul: "Technical Meeting (TM)",
    deskripsi:
      "Penjelasan teknis perlombaan, pengundian nomor urut tampil, dan sesi tanya jawab bersama dewan juri serta panitia.",
    status: "upcoming",
  },
  {
    fase: "Fase 03",
    tanggal: "1 – 3 Februari 2027",
    judul: "Opening Ceremony & Babak Penyisihan",
    deskripsi:
      "Pembukaan resmi PASCAL XV di SMAN 10 Fajar Harapan Banda Aceh serta pelaksanaan babak penyisihan seluruh cabang lomba.",
    status: "upcoming",
  },
  {
    fase: "Fase 04",
    tanggal: "4 – 5 Februari 2027",
    judul: "Babak Final, Closing & Penganugerahan",
    deskripsi:
      "Babak final, penampilan puncak Nusantara Vibrant Heritage, dan penyerahan piala serta hadiah kepada para juara.",
    status: "upcoming",
  },
];

export const FAQ_PASCAL: FaqItem[] = [
  {
    pertanyaan: "Siapa saja yang boleh mendaftar di PASCAL XV?",
    jawaban:
      "PASCAL XV terbuka untuk siswa/siswi aktif tingkat SMP/MTs dan SMA/MA/SMK sederajat se-Provinsi Aceh, serta beberapa cabang lomba tingkat Nasional dan Umum (seperti Fotografi, Esai, Ranking 1, Baca Puisi, F2SN, dan PASCAL Band Competition).",
  },
  {
    pertanyaan: "Bagaimana cara mendaftar cabang lomba?",
    jawaban:
      "Klik kartu cabang lomba yang kamu minati pada bagian Cabang Lomba, baca seluruh syarat dan ketentuan, lalu klik tombol 'Daftar via Google Form' untuk mengisi formulir pendaftaran resmi.",
  },
  {
    pertanyaan: "Apakah satu sekolah boleh mengirim lebih dari satu peserta atau tim?",
    jawaban:
      "Tergantung cabang lombanya. Pada cabang seperti Olimpiade dan C2FH jumlah peserta tidak dibatasi, sedangkan cabang beregu seperti PEDC, PIDC, Ratoh Jaroe, dan Tajhiz Mayyit dibatasi 1 tim per sekolah. Cek detail kuota pada masing-masing kartu lomba.",
  },
  {
    pertanyaan: "Apakah informasi lomba di website ini bisa diakses dengan mudah lewat HP?",
    jawaban:
      "Ya! Website resmi PASCAL XV dirancang mobile-first sehingga tampilannya responsif dan nyaman diakses dari smartphone, tablet, maupun desktop.",
  },
];
