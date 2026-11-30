import { Camera, ClipboardList, Award, ShieldCheck } from "lucide-react";
import { EVENT_CONFIG } from "@/data/event";
import { NusantaraDivider } from "@/components/NusantaraOrnaments";

const LANGKAH_DAFTAR = [
  {
    nomor: "01",
    judul: "Pilih Cabang Lomba",
    deskripsi:
      "Tentukan cabang sesuai jenjang (SMP/MTs, SMA/MA/SMK, atau Umum) dan cek syarat kepesertaannya.",
  },
  {
    nomor: "02",
    judul: "Unduh & Baca Juknis",
    deskripsi:
      "Pelajari petunjuk teknis resmi agar tidak melewatkan ketentuan berkas, format tim, maupun batas kuota.",
  },
  {
    nomor: "03",
    judul: "Isi Google Form Resmi",
    deskripsi:
      "Klik tombol Daftar pada detail lomba untuk mengisi biodata peserta dan mengunggah dokumen yang diminta.",
  },
  {
    nomor: "04",
    judul: "Konfirmasi & Technical Meeting",
    deskripsi:
      "Simpan bukti pendaftaran dan ikuti Technical Meeting pada tanggal yang ditetapkan panitia.",
  },
];

const GALERI_SLOTS = [
  {
    judul: "Opening Ceremony PASCAL",
    keterangan: "TODO: Ganti dengan foto asli Opening Ceremony edisi sebelumnya.",
  },
  {
    judul: "Kompetisi Sains & Debat",
    keterangan: "TODO: Ganti dengan foto asli pelaksanaan olimpiade atau debat.",
  },
  {
    judul: "Penampilan Seni Budaya Aceh",
    keterangan: "TODO: Ganti dengan foto asli Ratoh Jaroe / Rapai Geleng.",
  },
];

export default function AboutSection() {
  return (
    <section id="tentang" className="py-12 sm:py-20">
      <div className="mb-10">
        <NusantaraDivider />
      </div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        {/* 1. Tentang PASCAL XV & Makna Tema */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-emas)]">
              Tentang Acara
            </p>
            <h2
              className="font-display font-extrabold text-[var(--color-krem)] leading-[1.15]"
              style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}
            >
              Mengenal{" "}
              <span className="text-[var(--color-emas)]">PASCAL XV</span>
            </h2>
            <div className="max-w-[68ch] space-y-3 text-base text-[var(--text-secondary)] leading-relaxed">
              <p>
                {EVENT_CONFIG.nama} ({EVENT_CONFIG.kepanjangan}) adalah ajang
                kompetisi pelajar tahunan yang diselenggarakan oleh{" "}
                {EVENT_CONFIG.penyelenggara}, Banda Aceh sejak tahun{" "}
                {EVENT_CONFIG.tahunBerdiri}. Memasuki {EVENT_CONFIG.edisi},
                PASCAL mempertemukan pelajar SMP/MTs, SMA/MA/SMK, hingga kalangan
                umum di tingkat Aceh dan nasional.
              </p>
              <p>
                Mengusung tema{" "}
                <strong className="text-[var(--color-krem)] font-semibold">
                  {EVENT_CONFIG.tema}
                </strong>
                , PASCAL XV memadukan daya saing sains, kecakapan bahasa, nilai
                keagamaan, dan kekayaan seni budaya Aceh maupun Nusantara dalam
                satu panggung prestasi.
              </p>
            </div>
          </div>

          {/* Blok Penyeimbang Merah Sogan: Golden Ticket */}
          <div className="lg:col-span-5 rounded-2xl bg-[var(--surface-sogan)] border border-[var(--border-sogan)] p-6">
            <div className="flex items-center gap-2.5 mb-3">
              <ShieldCheck
                className="w-5 h-5 text-[var(--color-emas)] shrink-0"
                aria-hidden="true"
              />
              <h3 className="font-display text-lg font-bold text-[var(--color-krem)]">
                Golden Ticket {EVENT_CONFIG.penyelenggara}
              </h3>
            </div>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              Para juara pada cabang lomba tertentu berkesempatan memperoleh{" "}
              <strong className="text-[var(--color-krem)] font-semibold">
                Golden Ticket
              </strong>{" "}
              (jalur bebas tes tulis) penerimaan peserta didik baru{" "}
              {EVENT_CONFIG.penyelenggara}. Ketentuan cabang penerima dan syarat
              lengkap mengacu pada Juknis resmi.
            </p>
          </div>
        </div>

        {/* 2. Slot Galeri Dokumentasi Edisi Lalu (TODO foto asli, tanpa gambar stok) */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--color-krem)]">
                Dokumentasi Edisi Sebelumnya
              </h3>
              <p className="text-sm text-[var(--text-muted)]">
                Arsip kegiatan PASCAL di {EVENT_CONFIG.penyelenggara}.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {GALERI_SLOTS.map((slot) => (
              <div
                key={slot.judul}
                className="rounded-2xl bg-[var(--surface-card)] border border-dashed border-[var(--border-zamrud)] p-5 flex flex-col justify-between min-h-[168px]"
              >
                <div className="w-10 h-10 rounded-full bg-[var(--bg-page)] border border-[var(--border-zamrud)] flex items-center justify-center text-[var(--color-emas)] mb-4">
                  <Camera className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-base font-bold text-[var(--color-krem)] mb-1">
                    {slot.judul}
                  </p>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                    {slot.keterangan}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Cara Daftar & Biaya / Hadiah */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Cara Daftar (4 langkah) */}
          <div className="lg:col-span-7 rounded-2xl bg-[var(--surface-card)] border border-[var(--border-zamrud)] p-6">
            <div className="flex items-center gap-2.5 mb-5">
              <ClipboardList
                className="w-5 h-5 text-[var(--color-emas)] shrink-0"
                aria-hidden="true"
              />
              <h3 className="font-display text-xl font-bold text-[var(--color-krem)]">
                Cara Mendaftar
              </h3>
            </div>

            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {LANGKAH_DAFTAR.map((step) => (
                <li
                  key={step.nomor}
                  className="border-t border-[var(--border-subtle)] pt-3"
                >
                  <span className="font-display text-sm font-extrabold text-[var(--color-emas)]">
                    Langkah {step.nomor}
                  </span>
                  <h4 className="font-display text-base font-bold text-[var(--color-krem)] mt-0.5 mb-1">
                    {step.judul}
                  </h4>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {step.deskripsi}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Biaya & Hadiah (struktur siap isi TODO) */}
          <div className="lg:col-span-5 rounded-2xl bg-[var(--surface-sogan)] border border-[var(--border-sogan)] p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-5">
                <Award
                  className="w-5 h-5 text-[var(--color-emas)] shrink-0"
                  aria-hidden="true"
                />
                <h3 className="font-display text-xl font-bold text-[var(--color-krem)]">
                  Biaya &amp; Hadiah
                </h3>
              </div>

              <dl className="space-y-4">
                <div className="border-t border-[var(--border-subtle)] pt-3">
                  <dt className="text-xs font-bold uppercase tracking-wider text-[var(--color-emas)]">
                    Biaya Pendaftaran
                  </dt>
                  <dd className="text-sm sm:text-base text-[var(--text-secondary)] mt-1">
                    TODO: Isi nominal biaya pendaftaran per cabang individu &amp;
                    beregu setelah ditetapkan panitia.
                  </dd>
                </div>

                <div className="border-t border-[var(--border-subtle)] pt-3">
                  <dt className="text-xs font-bold uppercase tracking-wider text-[var(--color-emas)]">
                    Hadiah &amp; Penghargaan
                  </dt>
                  <dd className="text-sm sm:text-base text-[var(--text-secondary)] mt-1">
                    TODO: Isi total hadiah, piala bergilir/tetap, sertifikat,
                    serta daftar cabang penerima Golden Ticket.
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 pt-4 border-t border-[var(--border-subtle)]">
              <a
                href={EVENT_CONFIG.juknisUtamaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-bold text-[var(--color-emas)] hover:underline inline-flex items-center min-h-[44px]"
              >
                Lihat rincian lengkap di Juknis Resmi →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
