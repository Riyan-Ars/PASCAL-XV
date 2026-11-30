"use client";

import { useMemo, useState } from "react";
import {
  motion,
  AnimatePresence,
} from "framer-motion";
import {
  Search,
  ExternalLink,
  FileText,
  X,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import { DAFTAR_LOMBA, type LombaItem, type TingkatKategori } from "@/data/lomba";
import { NusantaraDivider } from "@/components/NusantaraOrnaments";

type FilterTab = "Semua" | "SMP/MTs" | "SMA/MA/SMK" | "Umum";
const FILTER_TABS: FilterTab[] = ["Semua", "SMP/MTs", "SMA/MA/SMK", "Umum"];

function getLevelBadge(kategori: TingkatKategori[]) {
  const hasSMP = kategori.includes("SMP/MTs");
  const hasSMA = kategori.includes("SMA/MA/SMK");
  const hasUmum = kategori.includes("Umum / Nasional");

  if (hasSMP && !hasSMA) {
    return { label: "SMP/MTs", cls: "bg-[#28734B]/20 text-[#4ADE80] border border-[#28734B]/40" };
  }
  if (hasSMA && !hasSMP) {
    return { label: "SMA/MA/SMK", cls: "bg-[#8D3F35] text-[#F0DFC0] border border-transparent" };
  }
  if (hasUmum && !hasSMP && !hasSMA) {
    return { label: "Umum / Nasional", cls: "bg-[#C9362B] text-white border border-transparent" };
  }
  // Multi-level (SMP + SMA, or others)
  if (hasSMP && hasSMA) {
    return { label: "SMP & SMA", cls: "bg-white/10 text-zinc-300 border border-white/15" };
  }
  return { label: "Nasional", cls: "bg-[#C9362B] text-white border border-transparent" };
}

function LombaCard({
  lomba,
  idx,
  onClick,
}: {
  lomba: LombaItem;
  idx: number;
  onClick: () => void;
}) {
  const badge = getLevelBadge(lomba.kategori);
  const metaParts = [
    lomba.cakupan,
    lomba.jenis_tim,
    lomba.kuota !== "Tidak Dibatasi" ? lomba.kuota : null,
  ].filter(Boolean);
  const metaLine = metaParts.join(" • ");

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.25) }}
      className="h-full"
    >
      <div
        onClick={onClick}
        className="group h-full rounded-2xl p-6 border border-white/[0.08] bg-[#141416] hover:bg-[#1C1C1F] hover:border-white/20 transition-all duration-200 flex flex-col justify-between cursor-pointer"
      >
        <div>
          {/* Row 1: Bidang + Badge */}
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium tracking-wider uppercase text-zinc-400 truncate">
              {lomba.bidang}
            </span>
            <span
              className={`shrink-0 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${badge.cls}`}
            >
              {badge.label}
            </span>
          </div>

          {/* Row 2: Title + Description */}
          <h3 className="text-lg font-semibold text-white tracking-tight mt-3 leading-snug">
            {lomba.nama}
          </h3>
          <p className="text-sm text-zinc-400 line-clamp-2 mt-1.5 leading-relaxed">
            {lomba.deskripsi}
          </p>
        </div>

        {/* Row 3: Footer */}
        <div className="border-t border-white/[0.06] pt-4 mt-5 flex items-center justify-between gap-2">
          <span className="text-xs text-zinc-300 leading-snug truncate">{metaLine}</span>
          <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
        </div>
      </div>
    </motion.div>
  );
}

export default function LombaSection() {
  const [activeTab, setActiveTab] = useState<FilterTab>("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLomba, setSelectedLomba] = useState<LombaItem | null>(null);

  const filteredLomba = useMemo(() => {
    return DAFTAR_LOMBA.filter((item) => {
      const matchesTab =
        activeTab === "Semua" ||
        (activeTab === "Umum"
          ? item.kategori.includes("Umum / Nasional")
          : item.kategori.includes(activeTab));

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        q === "" ||
        item.nama.toLowerCase().includes(q) ||
        item.bidang.toLowerCase().includes(q) ||
        item.tingkat.toLowerCase().includes(q) ||
        (item.singkatan && item.singkatan.toLowerCase().includes(q));
      return matchesTab && matchesSearch;
    });
  }, [activeTab, searchQuery]);

  return (
    <section
      id="cabang-lomba"
      className="relative py-14 sm:py-24"
    >
      <div className="mb-10">
        <NusantaraDivider />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/[0.06] border border-[#E9B83F]/30 text-[#E9B83F] text-[11px] font-bold uppercase tracking-[0.2em] mb-3">
            Kompetisi PASCAL XV
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.15] pb-1.5 bg-gradient-to-r from-[#F0DFC0] via-white to-[#E9B83F] bg-clip-text text-transparent mb-2">
            Cabang Lomba
          </h2>
          <p className="text-sm sm:text-base text-[#F0DFC0]/70">
            Pilih kategori jenjangmu, pelajari ketentuan lengkap, dan daftarkan
            perwakilan terbaik sekolahmu.
          </p>
        </motion.div>

        {/* Pill Tabs & Search */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-8">
          {/* Pill-Tabs: 1-row sleek horizontal bar with micro-batik & sliding Merah Saga background */}
          <div className="relative overflow-x-auto no-scrollbar flex items-center gap-1 bg-[#1A1614] bg-batik-micro p-1.5 rounded-full border border-[#E9B83F]/20 shadow-lg">
            {FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`relative whitespace-nowrap px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-sm font-semibold transition-colors cursor-pointer shrink-0 ${
                    isActive
                      ? "text-[#F0DFC0]"
                      : "text-[#F0DFC0]/65 hover:text-[#F0DFC0]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeTabBg"
                      className="absolute inset-0 rounded-full bg-[#C9362B] shadow-[0_0_18px_rgba(201,54,43,0.45)]"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-[#E9B83F] absolute left-4 top-1/2 -translate-y-1/2 z-10 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari lomba (Matematika, Ratoh...)"
              className="w-full pl-11 pr-10 py-2.5 rounded-full bg-black/30 backdrop-blur-md border border-white/10 text-sm text-[#F0DFC0] placeholder:text-[#F0DFC0]/40 focus:outline-none focus:border-[#C9362B] transition-all"
            />
            <AnimatePresence>
              {searchQuery && (
                <motion.button
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Hapus pencarian"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#F0DFC0]/60 hover:text-[#C9362B] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Result Count */}
        <p className="text-xs font-medium text-[#F0DFC0]/60 mb-5">
          Menampilkan{" "}
          <span className="text-[#E9B83F] font-bold">
            {filteredLomba.length}
          </span>{" "}
          cabang lomba
          {activeTab !== "Semua" ? ` · Kategori ${activeTab}` : ""}
        </p>

        {/* Grid */}
        <div className="bg-[#09090B]/70 rounded-3xl p-4 sm:p-5 -mx-1">
          {filteredLomba.length === 0 ? (
            <div className="text-center py-16 rounded-2xl bg-white/[0.03] border border-dashed border-white/15">
              <p className="font-display text-lg font-bold text-[#F0DFC0] mb-1">
                Lomba tidak ditemukan
              </p>
              <p className="text-sm text-[#F0DFC0]/60">
                Coba ubah kata kunci pencarian atau pilih kategori lain.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredLomba.map((lomba, idx) => (
                <LombaCard
                  key={lomba.id}
                  lomba={lomba}
                  idx={idx}
                  onClick={() => setSelectedLomba(lomba)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Modern Dark Glass Detail Modal / Drawer */}
      <AnimatePresence>
        {selectedLomba && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedLomba(null)}
              className="fixed inset-0 bg-black/75 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, y: 80, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 80, scale: 0.96 }}
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
              className="relative z-10 w-full sm:max-w-xl max-h-[90vh] overflow-y-auto bg-gradient-to-b from-[#2A120F] to-[#12281C] border border-white/15 rounded-t-3xl sm:rounded-3xl shadow-2xl p-6 sm:p-8 text-[#F0DFC0]"
            >
              <button
                type="button"
                onClick={() => setSelectedLomba(null)}
                aria-label="Tutup detail lomba"
                className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-[#C9362B] text-[#F0DFC0] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-wrap items-center gap-2 pr-10 mb-3">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#28734B] text-white">
                  {selectedLomba.tingkat}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/10 border border-white/10 text-[#F0DFC0]">
                  {selectedLomba.cakupan}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#E9B83F]/15 border border-[#E9B83F]/30 text-[#E9B83F]">
                  {selectedLomba.bidang}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-white mb-2">
                {selectedLomba.nama}
              </h3>
              <p className="text-sm text-[#F0DFC0]/75 leading-relaxed mb-6">
                {selectedLomba.deskripsi}
              </p>

              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="bg-white/[0.05] rounded-2xl p-3.5 border border-white/10">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-[#F0DFC0]/55">
                    Jenis Kepesertaan
                  </p>
                  <p className="text-sm font-bold text-[#F0DFC0] mt-0.5">
                    {selectedLomba.jenis_tim}
                  </p>
                </div>
                <div className="bg-white/[0.05] rounded-2xl p-3.5 border border-white/10">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-[#F0DFC0]/55">
                    Kuota Peserta
                  </p>
                  <p className="text-sm font-bold text-[#E9B83F] mt-0.5">
                    {selectedLomba.kuota}
                  </p>
                </div>
              </div>

              <div className="mb-7">
                <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-[#E9B83F] mb-3">
                  Syarat &amp; Ketentuan Lomba
                </h4>
                <ul className="space-y-2.5">
                  {selectedLomba.syarat.map((syarat, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-start gap-2.5 text-sm text-[#F0DFC0]/85"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#28734B] shrink-0 mt-0.5" />
                      <span>{syarat}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <motion.a
                  href={selectedLomba.link_gform}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#C9362B] hover:bg-[#b52f25] text-white font-bold text-sm shadow-[0_0_25px_rgba(201,54,43,0.4)] transition-colors"
                >
                  <span>Daftar via Google Form</span>
                  <ExternalLink className="w-4 h-4" />
                </motion.a>
                <motion.a
                  href={selectedLomba.link_juknis}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-white/[0.07] hover:bg-white/[0.12] border border-white/15 text-[#F0DFC0] font-semibold text-sm transition-colors"
                >
                  <FileText className="w-4 h-4 text-[#E9B83F]" />
                  <span>Juknis</span>
                </motion.a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
