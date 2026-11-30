"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Search,
  Users,
  MapPin,
  Ticket,
  ExternalLink,
  FileText,
  X,
  CheckCircle2,
  Atom,
  Calculator,
  Dna,
  Globe2,
  Brain,
  Languages,
  Mic2,
  Feather,
  Music,
  Film,
  BookOpen,
  Camera,
  Trophy,
  ArrowUpRight,
  AlertCircle,
} from "lucide-react";
import {
  DAFTAR_LOMBA,
  type BidangLomba,
  type LombaItem,
} from "@/data/lomba";
import { NusantaraDivider } from "@/components/NusantaraOrnaments";

type FilterJenjang = "Semua" | "SMP/MTs" | "SMA/MA/SMK" | "Umum";
const FILTER_JENJANG: FilterJenjang[] = [
  "Semua",
  "SMP/MTs",
  "SMA/MA/SMK",
  "Umum",
];

type FilterBidang = "Semua Bidang" | BidangLomba;
const FILTER_BIDANG: FilterBidang[] = [
  "Semua Bidang",
  "Sains & Akademik",
  "Bahasa & Debat",
  "Seni & Budaya",
  "Keagamaan",
  "Olahraga & Umum",
];

const BIDANG_DOT_CLASS: Record<BidangLomba, string> = {
  "Sains & Akademik": "bg-[var(--color-emas)]",
  "Bahasa & Debat": "bg-[var(--color-jingga)]",
  "Seni & Budaya": "bg-[var(--color-saga)]",
  Keagamaan: "bg-[var(--color-zamrud)]",
  "Olahraga & Umum": "bg-[var(--color-krem)]",
};

function LombaIcon({ lomba }: { lomba: LombaItem }) {
  const cls = "w-4 h-4 shrink-0";
  switch (lomba.id) {
    case "olimpiade-matematika":
    case "c2fh":
      return <Calculator className={cls} aria-hidden="true" />;
    case "olimpiade-fisika":
      return <Atom className={cls} aria-hidden="true" />;
    case "olimpiade-biologi":
      return <Dna className={cls} aria-hidden="true" />;
    case "olimpiade-ips":
      return <Globe2 className={cls} aria-hidden="true" />;
    case "clash-of-pascal":
    case "trivia-quiz":
    case "cerdas-cermat":
    case "ranking-1":
      return <Brain className={cls} aria-hidden="true" />;
    case "olimpiade-bahasa-inggris":
    case "spelling-bee":
      return <Languages className={cls} aria-hidden="true" />;
    case "pedc":
    case "pidc":
    case "english-speech":
    case "pidato-bahasa-aceh":
      return <Mic2 className={cls} aria-hidden="true" />;
    case "storytelling":
    case "baca-puisi":
    case "esai":
      return <Feather className={cls} aria-hidden="true" />;
    case "f2sn":
      return <Film className={cls} aria-hidden="true" />;
    case "ratoh-jaroe":
    case "rapai-geleng":
    case "vocal-solo":
    case "pascal-band":
      return <Music className={cls} aria-hidden="true" />;
    case "mtq":
    case "mhq-3-juz":
    case "syarhil-quran":
    case "tajhiz-mayyit":
      return <BookOpen className={cls} aria-hidden="true" />;
    case "fotografi":
      return <Camera className={cls} aria-hidden="true" />;
    default:
      return <Trophy className={cls} aria-hidden="true" />;
  }
}

export default function LombaSection() {
  const [activeJenjang, setActiveJenjang] = useState<FilterJenjang>("Semua");
  const [activeBidang, setActiveBidang] =
    useState<FilterBidang>("Semua Bidang");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLomba, setSelectedLomba] = useState<LombaItem | null>(null);
  const closeModalRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!selectedLomba) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeModalRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedLomba(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedLomba]);

  const filteredLomba = useMemo(() => {
    return DAFTAR_LOMBA.filter((item) => {
      const matchesJenjang =
        activeJenjang === "Semua" || item.kategori.includes(activeJenjang);
      const matchesBidang =
        activeBidang === "Semua Bidang" || item.bidang === activeBidang;

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        q === "" ||
        item.nama.toLowerCase().includes(q) ||
        item.bidang.toLowerCase().includes(q) ||
        item.tingkat.toLowerCase().includes(q) ||
        item.cakupan.toLowerCase().includes(q) ||
        (item.singkatan && item.singkatan.toLowerCase().includes(q));

      return matchesJenjang && matchesBidang && matchesSearch;
    });
  }, [activeJenjang, activeBidang, searchQuery]);

  const resetAllFilters = () => {
    setActiveJenjang("Semua");
    setActiveBidang("Semua Bidang");
    setSearchQuery("");
  };

  return (
    <section id="cabang-lomba" className="py-12 sm:py-20">
      <div className="mb-10">
        <NusantaraDivider />
      </div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-emas)] mb-2">
            Kompetisi PASCAL XV
          </p>
          <h2
            className="font-display font-extrabold text-[var(--color-krem)] leading-[1.15] mb-2"
            style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}
          >
            Cabang <span className="text-[var(--color-emas)]">Lomba</span>
          </h2>
          <p className="text-base text-[var(--text-secondary)]">
            Pilih cabang sesuai jenjang dan bidangmu, pelajari ketentuannya,
            lalu daftarkan perwakilan terbaik sekolahmu.
          </p>
        </div>

        {/* Filter Controls: 1-line summary + Bidang Segmented Control, Jenjang Chips, Search */}
        <div className="space-y-4 mb-6">
          {/* Summary + Bidang Filter */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <p className="text-sm font-semibold text-[var(--color-krem)] shrink-0">
              <span className="text-[var(--color-emas)] font-bold">
                {DAFTAR_LOMBA.length} cabang
              </span>{" "}
              · 5 bidang
            </p>

            <div
              role="group"
              aria-label="Filter bidang lomba"
              className="flex items-center gap-1.5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-1"
            >
              {FILTER_BIDANG.map((bidang) => {
                const isActive = activeBidang === bidang;
                return (
                  <button
                    key={bidang}
                    type="button"
                    onClick={() => setActiveBidang(bidang)}
                    className={`snap-start whitespace-nowrap min-h-[44px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer shrink-0 ${
                      isActive
                        ? "bg-[var(--surface-pill-zamrud)] border-[var(--color-emas)] text-[var(--color-krem)]"
                        : "bg-[var(--surface-card)] border-[var(--border-zamrud)] text-[var(--text-secondary)] hover:text-[var(--color-krem)]"
                    }`}
                  >
                    {bidang}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Jenjang Chips + Search */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div
              role="group"
              aria-label="Filter jenjang peserta"
              className="flex items-center gap-1.5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-1"
            >
              {FILTER_JENJANG.map((jenjang) => {
                const isActive = activeJenjang === jenjang;
                return (
                  <button
                    key={jenjang}
                    type="button"
                    onClick={() => setActiveJenjang(jenjang)}
                    className={`snap-start whitespace-nowrap min-h-[44px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer shrink-0 ${
                      isActive
                        ? "bg-[var(--color-saga)] border-[var(--color-saga)] text-[var(--text-on-saga)]"
                        : "bg-transparent border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-emas)]"
                    }`}
                  >
                    {jenjang}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-80">
              <Search
                className="w-4 h-4 text-[var(--color-emas)] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari lomba (Matematika, Ratoh...)"
                aria-label="Cari cabang lomba"
                className="w-full min-h-[44px] pl-11 pr-10 py-2.5 rounded-full bg-[var(--surface-card)] border border-[var(--border-zamrud)] text-sm sm:text-base text-[var(--color-krem)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--color-jingga)] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Hapus pencarian"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 inline-flex items-center justify-center rounded-full text-[var(--text-secondary)] hover:text-[var(--color-krem)] cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Result Count */}
        <p className="text-sm font-medium text-[var(--text-secondary)] mb-5">
          Menampilkan{" "}
          <span className="text-[var(--color-emas)] font-bold">
            {filteredLomba.length}
          </span>{" "}
          cabang
          {activeJenjang !== "Semua" ? ` · Jenjang ${activeJenjang}` : ""}
          {activeBidang !== "Semua Bidang" ? ` · ${activeBidang}` : ""}
        </p>

        {/* Grid: 1 col (<640px), 2 col (640-1023px), 3 col (>=1024px) */}
        {filteredLomba.length === 0 ? (
          <div className="text-center py-14 px-6 rounded-2xl bg-[var(--surface-card)] border border-[var(--border-zamrud)]">
            <p className="font-display text-lg font-bold text-[var(--color-krem)] mb-1">
              Tidak ada cabang lomba yang cocok
            </p>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] mb-5">
              Coba ubah kata kunci pencarian atau tampilkan semua jenjang dan
              bidang.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full bg-[var(--color-saga)] hover:bg-[var(--color-saga-hover)] text-[var(--color-krem)] text-sm font-bold cursor-pointer transition-colors"
            >
              Tampilkan Semua Lomba
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {filteredLomba.map((lomba) => (
              <article
                key={lomba.id}
                className="rounded-2xl bg-[var(--surface-card)] border border-[var(--border-zamrud)] hover:border-[var(--border-emas)] transition-colors p-5 flex flex-col justify-between"
              >
                <div>
                  {/* Top Row: Bidang accent dot + icon + Jenjang badge */}
                  <div className="flex items-start justify-between gap-2 mb-3.5">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="w-8 h-8 rounded-lg bg-[var(--bg-page)] border border-[var(--border-zamrud)] flex items-center justify-center text-[var(--color-emas)] shrink-0"
                        aria-hidden="true"
                      >
                        <LombaIcon lomba={lomba} />
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] truncate">
                        <span
                          className={`w-2 h-2 rounded-full shrink-0 ${
                            BIDANG_DOT_CLASS[lomba.bidang]
                          }`}
                          aria-hidden="true"
                        />
                        <span className="truncate">{lomba.bidang}</span>
                      </span>
                    </div>

                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[var(--bg-page)] border border-[var(--border-subtle)] text-[var(--color-krem)] shrink-0">
                      {lomba.tingkat}
                    </span>
                  </div>

                  {/* Title & Complete 2-Line Description */}
                  <h3 className="font-display text-lg font-bold text-[var(--color-krem)] mb-2 leading-snug">
                    {lomba.nama}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] line-clamp-2 mb-4 leading-relaxed">
                    {lomba.deskripsi}
                  </p>
                </div>

                {/* Metadata & Action */}
                <div className="pt-3.5 border-t border-[var(--border-subtle)] space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 text-xs text-[var(--text-secondary)]">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin
                        className="w-3.5 h-3.5 text-[var(--color-jingga)] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{lomba.cakupan}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users
                        className="w-3.5 h-3.5 text-[var(--color-emas)] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{lomba.format_peserta}</span>
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-[var(--bg-page)] border border-[var(--border-emas)] text-[var(--color-emas)]">
                      <Ticket className="w-3 h-3 shrink-0" aria-hidden="true" />
                      <span>{lomba.kuota}</span>
                    </span>

                    <button
                      type="button"
                      onClick={() => setSelectedLomba(lomba)}
                      className="inline-flex items-center gap-1 min-h-[44px] px-3 py-2 -mr-2 rounded-full text-sm font-bold text-[var(--color-krem)] hover:text-[var(--color-emas)] transition-colors cursor-pointer"
                    >
                      <span>Detail &amp; Daftar</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Detail Lomba: Bottom Sheet on Mobile, Centered Modal on Desktop */}
      {selectedLomba && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-lomba-title"
        >
          <div
            className="fixed inset-0 bg-black/75"
            onClick={() => setSelectedLomba(null)}
            aria-hidden="true"
          />

          <div
            className="relative z-10 w-full sm:max-w-xl h-[90dvh] sm:h-auto sm:max-h-[90dvh] overflow-y-auto bg-[var(--surface-card)] border border-[var(--border-zamrud)] rounded-t-2xl sm:rounded-2xl p-6 sm:p-8 text-[var(--color-krem)]"
            style={{ paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))" }}
          >
            <button
              ref={closeModalRef}
              type="button"
              onClick={() => setSelectedLomba(null)}
              aria-label="Tutup detail lomba"
              className="absolute top-4 right-4 w-11 h-11 inline-flex items-center justify-center rounded-full bg-[var(--bg-page)] border border-[var(--border-subtle)] text-[var(--color-krem)] hover:border-[var(--color-jingga)] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="flex flex-wrap items-center gap-2 pr-12 mb-3">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[var(--color-zamrud)] text-[var(--color-krem)]">
                {selectedLomba.tingkat}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[var(--bg-page)] border border-[var(--border-subtle)] text-[var(--color-krem)]">
                {selectedLomba.cakupan}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[var(--bg-page)] border border-[var(--border-emas)] text-[var(--color-emas)]">
                {selectedLomba.bidang}
              </span>
            </div>

            <h3
              id="modal-lomba-title"
              className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--color-krem)] mb-2 pr-8"
            >
              {selectedLomba.nama}
            </h3>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed mb-5">
              {selectedLomba.deskripsi}
            </p>

            {selectedLomba.catatan_todo && (
              <div className="mb-5 p-3.5 rounded-2xl bg-[var(--surface-sogan)] border border-[var(--border-sogan)] flex items-start gap-2.5 text-xs sm:text-sm text-[var(--color-krem)]">
                <AlertCircle
                  className="w-4 h-4 text-[var(--color-emas)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{selectedLomba.catatan_todo}</span>
              </div>
            )}

            {/* Format & Kuota */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
              <div className="bg-[var(--bg-page)] rounded-2xl p-3.5 border border-[var(--border-subtle)]">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Format Peserta
                </p>
                <p className="text-sm font-bold text-[var(--color-krem)] mt-0.5">
                  {selectedLomba.format_peserta}
                </p>
              </div>
              <div className="bg-[var(--bg-page)] rounded-2xl p-3.5 border border-[var(--border-subtle)]">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Kuota
                </p>
                <p className="text-sm font-bold text-[var(--color-emas)] mt-0.5">
                  {selectedLomba.kuota}
                </p>
              </div>
            </div>

            {/* Struktur Biaya, Jadwal, Hadiah (TODO panitia) */}
            <dl className="grid grid-cols-1 gap-3 mb-6 bg-[var(--bg-page)] rounded-2xl p-4 border border-[var(--border-subtle)]">
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-[var(--color-emas)]">
                  Biaya Pendaftaran
                </dt>
                <dd className="text-sm text-[var(--text-secondary)] mt-0.5">
                  {selectedLomba.biaya}
                </dd>
              </div>
              <div className="border-t border-[var(--border-subtle)] pt-2.5">
                <dt className="text-xs font-bold uppercase tracking-wider text-[var(--color-emas)]">
                  Jadwal Pelaksanaan
                </dt>
                <dd className="text-sm text-[var(--text-secondary)] mt-0.5">
                  {selectedLomba.jadwal}
                </dd>
              </div>
              <div className="border-t border-[var(--border-subtle)] pt-2.5">
                <dt className="text-xs font-bold uppercase tracking-wider text-[var(--color-emas)]">
                  Hadiah &amp; Penghargaan
                </dt>
                <dd className="text-sm text-[var(--text-secondary)] mt-0.5">
                  {selectedLomba.hadiah}
                </dd>
              </div>
            </dl>

            {/* Syarat & Ketentuan */}
            <div className="mb-7">
              <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-[var(--color-emas)] mb-3">
                Syarat &amp; Ketentuan
              </h4>
              <ul className="space-y-2">
                {selectedLomba.syarat.map((syarat, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[var(--color-emas)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{syarat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={selectedLomba.link_gform}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full bg-[var(--color-saga)] hover:bg-[var(--color-saga-hover)] text-[var(--color-krem)] font-bold text-sm sm:text-base transition-colors"
              >
                <span>Daftar via Google Form</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={selectedLomba.link_juknis}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-full border border-[var(--border-emas)] hover:bg-[var(--bg-page)] text-[var(--color-krem)] font-semibold text-sm sm:text-base transition-colors"
              >
                <FileText
                  className="w-4 h-4 text-[var(--color-emas)] shrink-0"
                  aria-hidden="true"
                />
                <span>Unduh Juknis</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
