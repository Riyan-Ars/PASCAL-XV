"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ExternalLink,
  FileText,
  Table2,
  X,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import {
  DAFTAR_LOMBA,
  getSpreadsheetByJenjang,
  type LombaItem,
  type TingkatKategori,
} from "@/data/lomba";
import { NusantaraDivider } from "@/components/NusantaraOrnaments";

const JENJANG_TABS: { key: TingkatKategori; label: string; desc: string }[] = [
  { key: "SD/MI", label: "SD/MI", desc: "Sekolah Dasar / Madrasah Ibtidaiyah" },
  { key: "SMP/MTs", label: "SMP/MTs", desc: "SMP / Madrasah Tsanawiyah Sederajat" },
  { key: "SMA/MA", label: "SMA/MA", desc: "SMA / MA / SMK Sederajat" },
  { key: "Umum", label: "Umum", desc: "Terbuka Umum & Pelajar Nasional" },
];

function getJenjangBadgeStyle(jenjang: TingkatKategori) {
  switch (jenjang) {
    case "SD/MI":
      return "bg-[#E9B83F]/15 text-[#FFF3A8] border-[#E9B83F]/40";
    case "SMP/MTs":
      return "bg-[#28734B]/25 text-[#86EFAC] border-[#28734B]/55";
    case "SMA/MA":
      return "bg-[#8D3F35]/40 text-[#F0DFC0] border-[#C9362B]/45";
    case "Umum":
      return "bg-[#C9362B]/30 text-[#FFD5D0] border-[#C9362B]/55";
  }
}

function matchesQuery(item: LombaItem, query: string): boolean {
  if (!query) return true;
  return (
    item.nama.toLowerCase().includes(query) ||
    item.bidang.toLowerCase().includes(query) ||
    item.tingkat.toLowerCase().includes(query) ||
    Boolean(item.singkatan && item.singkatan.toLowerCase().includes(query))
  );
}

function LombaCard({
  lomba,
  activeJenjang,
  idx,
  onClick,
}: {
  lomba: LombaItem;
  activeJenjang: TingkatKategori;
  idx: number;
  onClick: () => void;
}) {
  const badgeStyle = getJenjangBadgeStyle(activeJenjang);
  const metaParts = [
    lomba.cakupan,
    lomba.jenis_tim,
    lomba.kuota !== "Tidak Dibatasi" ? lomba.kuota : "Kuota Terbuka",
  ];
  const metaLine = metaParts.join(" · ");

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: Math.min(idx * 0.025, 0.2) }}
      className="h-full"
    >
      <button
        type="button"
        onClick={onClick}
        className="group w-full h-full text-left rounded-2xl p-5 sm:p-6 border border-[#E9B83F]/15 bg-[#0A1D13]/90 hover:bg-[#102A1C]/95 hover:border-[#E9B83F]/40 shadow-[0_8px_24px_rgba(0,0,0,0.28)] transition-all duration-200 flex flex-col justify-between cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E9B83F]"
      >
        <div className="w-full">
          {/* Top Row: Bidang & Active Jenjang Pill */}
          <div className="flex items-center justify-between gap-2.5">
            <span className="text-[11px] font-semibold tracking-wider uppercase text-[#E9B83F]/85 truncate">
              {lomba.bidang}
            </span>
            <span
              className={`shrink-0 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${badgeStyle}`}
            >
              {activeJenjang}
            </span>
          </div>

          {/* Competition Name & Brief Description */}
          <h3 className="font-display text-lg sm:text-[19px] font-bold text-[#F0DFC0] group-hover:text-white tracking-tight mt-3 leading-snug transition-colors">
            {lomba.nama}
          </h3>
          <p className="text-sm text-[#F0DFC0]/70 line-clamp-2 mt-1.5 leading-relaxed">
            {lomba.deskripsi}
          </p>
        </div>

        {/* Footer Meta */}
        <div className="w-full border-t border-[#E9B83F]/10 pt-3.5 mt-5 flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-[#F0DFC0]/80 leading-snug truncate">
            {metaLine}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#E9B83F] shrink-0">
            <span className="hidden sm:inline opacity-0 group-hover:opacity-100 transition-opacity">
              Detail
            </span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </span>
        </div>
      </button>
    </motion.article>
  );
}

const emptySubscribe = () => () => {};

export default function LombaSection() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [activeTab, setActiveTab] = useState<TingkatKategori>("SD/MI");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLomba, setSelectedLomba] = useState<LombaItem | null>(null);

  // Lock background scroll & close on Escape while modal is open
  useEffect(() => {
    if (!selectedLomba) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedLomba(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedLomba]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  // Compute match counts across all 4 jenjang tabs for clear visibility
  const countsByTab = useMemo(() => {
    const counts: Record<TingkatKategori, number> = {
      "SD/MI": 0,
      "SMP/MTs": 0,
      "SMA/MA": 0,
      Umum: 0,
    };
    for (const item of DAFTAR_LOMBA) {
      if (!matchesQuery(item, normalizedQuery)) continue;
      for (const kat of item.kategori) {
        counts[kat] += 1;
      }
    }
    return counts;
  }, [normalizedQuery]);

  const filteredLomba = useMemo(() => {
    return DAFTAR_LOMBA.filter(
      (item) =>
        item.kategori.includes(activeTab) && matchesQuery(item, normalizedQuery)
    );
  }, [activeTab, normalizedQuery]);

  // Suggest another tab if search has matches elsewhere
  const alternativeTabWithMatches = useMemo(() => {
    if (filteredLomba.length > 0 || !normalizedQuery) return null;
    return (
      JENJANG_TABS.find((t) => t.key !== activeTab && countsByTab[t.key] > 0) ??
      null
    );
  }, [filteredLomba.length, normalizedQuery, activeTab, countsByTab]);

  const activeTabInfo =
    JENJANG_TABS.find((t) => t.key === activeTab) ?? JENJANG_TABS[0];
  const activeSpreadsheetUrl = getSpreadsheetByJenjang(activeTab);
  const hasActiveSpreadsheet =
    Boolean(activeSpreadsheetUrl) &&
    !activeSpreadsheetUrl.includes("PLACEHOLDER_");

  return (
    <section id="cabang-lomba" className="relative py-14 sm:py-24">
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
          className="text-center max-w-2xl mx-auto mb-9 sm:mb-11"
        >
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#163D29]/80 border border-[#E9B83F]/30 text-[#E9B83F] text-[11px] font-bold uppercase tracking-[0.2em] mb-3">
            4 Kategori Jenjang
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.15] pb-1.5 bg-gradient-to-r from-[#F0DFC0] via-white to-[#E9B83F] bg-clip-text text-transparent mb-2">
            Daftar Cabang Lomba
          </h2>
          <p className="text-sm sm:text-base text-[#F0DFC0]/75">
            Pilih kategori jenjang sekolah atau umum untuk melihat daftar lomba,
            ketentuan peserta, serta tautan pendaftaran resmi.
          </p>
        </motion.div>

        {/* Controls Bar: 4 Jenjang Tabs + Search Input */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3.5 mb-6">
          {/* Exactly 4 Equal/Balanced School-Level Tabs */}
          <div
            role="tablist"
            aria-label="Filter Jenjang Cabang Lomba"
            className="grid grid-cols-4 sm:inline-flex items-center gap-1 bg-[#0A1B12]/95 bg-batik-micro p-1.5 rounded-2xl sm:rounded-full border border-[#E9B83F]/25 shadow-[0_8px_24px_rgba(0,0,0,0.35)]"
          >
            {JENJANG_TABS.map((tab) => {
              const isActive = activeTab === tab.key;
              const count = countsByTab[tab.key];
              return (
                <button
                  key={tab.key}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`relative min-h-[42px] px-2 sm:px-4 py-2 rounded-xl sm:rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
                    isActive
                      ? "text-white"
                      : "text-[#F0DFC0]/70 hover:text-[#F0DFC0]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeJenjangPill"
                      className="absolute inset-0 rounded-xl sm:rounded-full bg-gradient-to-r from-[#C9362B] to-[#A8281F] border border-[#E9B83F]/30 shadow-[0_4px_16px_rgba(201,54,43,0.45)]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 whitespace-nowrap">
                    {tab.label}
                  </span>
                  <span
                    className={`relative z-10 text-[10px] px-1.5 py-0.5 rounded-full font-bold tabular-nums ${
                      isActive
                        ? "bg-black/25 text-[#FFF3A8]"
                        : "bg-white/[0.06] text-[#F0DFC0]/60"
                    }`}
                  >
                    {count}
                  </span>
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
              placeholder="Cari cabang lomba..."
              aria-label="Cari cabang lomba"
              className="w-full min-h-[44px] pl-11 pr-10 py-2.5 rounded-full bg-[#0A1B12]/90 border border-[#E9B83F]/20 text-sm text-[#F0DFC0] placeholder:text-[#F0DFC0]/45 focus:outline-none focus:border-[#E9B83F]/60 transition-all"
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
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full text-[#F0DFC0]/65 hover:text-[#E9B83F] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Active Jenjang Context Bar + Per-Jenjang Spreadsheet Link */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 px-4 py-3 mb-6 rounded-2xl bg-[#0B1E14]/80 border border-[#E9B83F]/15">
          <p className="text-xs sm:text-sm text-[#F0DFC0]/80">
            Jenjang{" "}
            <span className="font-bold text-[#E9B83F]">
              {activeTabInfo.label}
            </span>{" "}
            <span className="text-[#F0DFC0]/55">({activeTabInfo.desc})</span> ·{" "}
            <span className="font-semibold text-white">
              {filteredLomba.length} cabang lomba
            </span>
          </p>

          {hasActiveSpreadsheet && (
            <a
              href={activeSpreadsheetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E9B83F] hover:text-[#FFF3A8] transition-colors w-fit"
            >
              <Table2 className="w-3.5 h-3.5 shrink-0" />
              <span>Rekap &amp; Form Jenjang {activeTabInfo.label}</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </a>
          )}
        </div>

        {/* Cards Grid */}
        <div>
          {filteredLomba.length === 0 ? (
            <div className="text-center py-14 px-4 rounded-2xl bg-[#0A1D13]/80 border border-dashed border-[#E9B83F]/25">
              <p className="font-display text-lg font-bold text-[#F0DFC0] mb-1.5">
                Tidak ada cabang lomba yang cocok di jenjang {activeTab}
              </p>
              <p className="text-sm text-[#F0DFC0]/65 mb-4">
                Periksa kata kunci pencarian atau beralih ke tab jenjang lainnya.
              </p>
              {alternativeTabWithMatches && (
                <button
                  type="button"
                  onClick={() => setActiveTab(alternativeTabWithMatches.key)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#28734B] hover:bg-[#31885A] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  <span>
                    Lihat {countsByTab[alternativeTabWithMatches.key]} hasil di{" "}
                    {alternativeTabWithMatches.label}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredLomba.map((lomba, idx) => (
                <LombaCard
                  key={`${activeTab}-${lomba.id}`}
                  lomba={lomba}
                  activeJenjang={activeTab}
                  idx={idx}
                  onClick={() => setSelectedLomba(lomba)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Competition Detail Modal / Mobile Bottom Sheet — Portaled to body above Navbar */}
      {isClient &&
        createPortal(
          <AnimatePresence>
            {selectedLomba && (
              <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-6">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setSelectedLomba(null)}
                  className="fixed inset-0 bg-black/75 backdrop-blur-md"
                />
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="modal-lomba-title"
                  initial={{ opacity: 0, y: 40, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 40, scale: 0.97 }}
                  transition={{ type: "spring", damping: 28, stiffness: 320 }}
                  className="relative z-10 w-full sm:max-w-xl max-h-[88dvh] sm:max-h-[calc(100dvh-3rem)] overflow-y-auto bg-gradient-to-b from-[#0E291B] via-[#13231B] to-[#2B110E] border border-[#E9B83F]/30 rounded-t-3xl sm:rounded-3xl shadow-[0_24px_64px_rgba(0,0,0,0.75)] p-5 sm:p-7 text-[#F0DFC0]"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedLomba(null)}
                    aria-label="Tutup detail lomba"
                    className="absolute top-4 right-4 sm:top-5 sm:right-5 p-2 rounded-full bg-white/10 hover:bg-[#C9362B] text-[#F0DFC0] transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="flex flex-wrap items-center gap-2 pr-10 mb-3">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#28734B] text-white">
                      Jenjang {activeTab}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/10 border border-white/10 text-[#F0DFC0]">
                      {selectedLomba.cakupan}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#E9B83F]/15 border border-[#E9B83F]/30 text-[#E9B83F]">
                      {selectedLomba.bidang}
                    </span>
                  </div>

                  <h3
                    id="modal-lomba-title"
                    className="font-display text-xl sm:text-2xl font-extrabold tracking-[-0.02em] text-white mb-2"
                  >
                    {selectedLomba.nama}
                  </h3>
                  <p className="text-sm text-[#F0DFC0]/80 leading-relaxed mb-5">
                    {selectedLomba.deskripsi}
                  </p>

                  <div className="grid grid-cols-2 gap-3 mb-5">
                    <div className="bg-black/25 rounded-2xl p-3.5 border border-[#E9B83F]/15">
                      <p className="text-[11px] font-medium uppercase tracking-wider text-[#F0DFC0]/60">
                        Jenis Kepesertaan
                      </p>
                      <p className="text-sm font-bold text-[#F0DFC0] mt-0.5">
                        {selectedLomba.jenis_tim}
                      </p>
                    </div>
                    <div className="bg-black/25 rounded-2xl p-3.5 border border-[#E9B83F]/15">
                      <p className="text-[11px] font-medium uppercase tracking-wider text-[#F0DFC0]/60">
                        Kuota Peserta
                      </p>
                      <p className="text-sm font-bold text-[#E9B83F] mt-0.5">
                        {selectedLomba.kuota}
                      </p>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-[#E9B83F] mb-2.5">
                      Syarat &amp; Ketentuan Lomba
                    </h4>
                    <ul className="space-y-2">
                      {selectedLomba.syarat.map((syarat, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm text-[#F0DFC0]/90"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#4ADE80] shrink-0 mt-0.5" />
                          <span>{syarat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <a
                      href={selectedLomba.link_gform}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 rounded-2xl bg-[#C9362B] hover:bg-[#D93F33] text-white font-bold text-sm shadow-[0_8px_24px_rgba(0,0,0,0.4)] transition-colors"
                    >
                      <span>Daftar Cabang Ini</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    {hasActiveSpreadsheet && (
                      <a
                        href={activeSpreadsheetUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-3 rounded-2xl bg-[#163D29] hover:bg-[#1E5237] border border-[#28734B] text-[#F0DFC0] font-semibold text-sm transition-colors"
                      >
                        <Table2 className="w-4 h-4 text-[#E9B83F]" />
                        <span>Rekap {activeTab}</span>
                      </a>
                    )}
                    <a
                      href={selectedLomba.link_juknis}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-3 rounded-2xl bg-white/[0.07] hover:bg-white/[0.12] border border-white/15 text-[#F0DFC0] font-semibold text-sm transition-colors"
                    >
                      <FileText className="w-4 h-4 text-[#E9B83F]" />
                      <span>Juknis</span>
                    </a>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
