"use client";

import { useMemo, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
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
  Languages,
  Music,
  BookOpen,
  Trophy,
  ArrowUpRight,
  TrendingUp,
} from "lucide-react";
import { DAFTAR_LOMBA, type LombaItem } from "@/data/lomba";
import { NusantaraDivider } from "@/components/NusantaraOrnaments";

type FilterTab = "Semua" | "SMP/MTs" | "SMA/MA/SMK" | "Umum";
const FILTER_TABS: FilterTab[] = ["Semua", "SMP/MTs", "SMA/MA/SMK", "Umum"];

const BIDANG_META: {
  key: LombaItem["bidang"];
  short: string;
}[] = [
  { key: "Sains & Akademik", short: "Sains" },
  { key: "Bahasa & Debat", short: "Bahasa" },
  { key: "Seni & Budaya", short: "Seni" },
  { key: "Keagamaan", short: "Agama" },
  { key: "Olahraga & Umum", short: "Umum" },
];

const SPARKLINE_DOTS = [
  { x: 10, y: 34, c: "#28734B" },
  { x: 28, y: 26, c: "#28734B" },
  { x: 46, y: 30, c: "#E9B83F" },
  { x: 64, y: 20, c: "#E9B83F" },
  { x: 82, y: 25, c: "#EB7628" },
  { x: 100, y: 14, c: "#E9B83F" },
  { x: 118, y: 18, c: "#C9362B" },
  { x: 136, y: 9, c: "#E9B83F" },
];

function BidangIcon({ bidang }: { bidang: LombaItem["bidang"] }) {
  switch (bidang) {
    case "Sains & Akademik":
      return <Atom className="w-4 h-4" />;
    case "Bahasa & Debat":
      return <Languages className="w-4 h-4" />;
    case "Seni & Budaya":
      return <Music className="w-4 h-4" />;
    case "Keagamaan":
      return <BookOpen className="w-4 h-4" />;
    default:
      return <Trophy className="w-4 h-4" />;
  }
}

function TiltCard({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 20 });
  const springY = useSpring(y, { stiffness: 200, damping: 20 });
  const rotateX = useTransform(springY, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(springX, [-0.5, 0.5], ["-5deg", "5deg"]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 800 }}
      whileHover={{ y: -5, scale: 1.015 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="cursor-pointer h-full"
    >
      {children}
    </motion.div>
  );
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
  const isEmerald = idx % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.25) }}
      className="h-full"
    >
      <TiltCard onClick={onClick}>
        <div
          className={`group h-full rounded-2xl p-5 sm:p-6 border transition-all duration-300 flex flex-col justify-between shadow-lg ${
            isEmerald
              ? "bg-[#163D29] border-[#28734B]/60 hover:border-[#E9B83F]/70 hover:shadow-[0_12px_32px_rgba(40,115,75,0.3)]"
              : "bg-[#4A1F1A] border-[#8D3F35]/60 hover:border-[#EB7628]/70 hover:shadow-[0_12px_32px_rgba(201,54,43,0.3)]"
          }`}
        >
          <div>
            {/* Top Row: Minimal Icon + Tingkat Pill */}
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-[#E9B83F] border ${
                    isEmerald
                      ? "bg-[#112E1F] border-[#28734B]/60"
                      : "bg-[#361511] border-[#8D3F35]/60"
                  }`}
                >
                  <BidangIcon bidang={lomba.bidang} />
                </div>
                <span className="text-[11px] font-medium text-[#F0DFC0]/75">
                  {lomba.bidang}
                </span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-black/25 border border-white/10 text-[#F0DFC0]">
                {lomba.tingkat}
              </span>
            </div>

            {/* Title & Description */}
            <h3 className="font-display text-lg font-bold tracking-tight text-[#F0DFC0] group-hover:text-white transition-colors mb-2 leading-snug">
              {lomba.nama}
            </h3>
            <p className="text-xs sm:text-sm text-[#F0DFC0]/75 line-clamp-2 mb-5 leading-relaxed">
              {lomba.deskripsi}
            </p>
          </div>

          {/* Bottom Metadata & Action */}
          <div className="pt-4 border-t border-white/10 space-y-3">
            <div className="flex items-center justify-between text-xs text-[#F0DFC0]/80">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#EB7628]" />
                {lomba.cakupan}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#E9B83F]" />
                {lomba.jenis_tim}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#160E08]/50 border border-[#E9B83F]/35 text-[#E9B83F]">
                <Ticket className="w-3 h-3" />
                {lomba.kuota}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#F0DFC0] group-hover:text-[#E9B83F] transition-colors">
                <span>Detail &amp; Daftar</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}

export default function LombaSection() {
  const [activeTab, setActiveTab] = useState<FilterTab>("Semua");
  const [selectedBidang, setSelectedBidang] = useState<LombaItem["bidang"] | null>(
    null
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLomba, setSelectedLomba] = useState<LombaItem | null>(null);

  const bidangCounts = useMemo(() => {
    const counts = BIDANG_META.map((b) => ({
      ...b,
      count: DAFTAR_LOMBA.filter((l) => l.bidang === b.key).length,
    }));
    const maxCount = Math.max(...counts.map((c) => c.count), 1);
    return counts.map((c) => ({
      ...c,
      pct: Math.round((c.count / maxCount) * 100),
      isMax: c.count === maxCount,
    }));
  }, []);

  const filteredLomba = useMemo(() => {
    return DAFTAR_LOMBA.filter((item) => {
      const matchesTab =
        activeTab === "Semua" ||
        (activeTab === "Umum"
          ? item.kategori.includes("Umum / Nasional")
          : item.kategori.includes(activeTab));

      const matchesBidang =
        selectedBidang === null || item.bidang === selectedBidang;

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        q === "" ||
        item.nama.toLowerCase().includes(q) ||
        item.bidang.toLowerCase().includes(q) ||
        item.tingkat.toLowerCase().includes(q) ||
        (item.singkatan && item.singkatan.toLowerCase().includes(q));
      return matchesTab && matchesBidang && matchesSearch;
    });
  }, [activeTab, selectedBidang, searchQuery]);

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
          className="text-center max-w-2xl mx-auto mb-8 sm:mb-10"
        >
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/[0.06] border border-[#E9B83F]/30 text-[#E9B83F] text-[11px] font-bold uppercase tracking-[0.2em] mb-3">
            Kompetisi PASCAL XV
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.15] pb-1.5 bg-gradient-to-r from-[#F0DFC0] via-white to-[#E9B83F] bg-clip-text text-transparent mb-2">
            Cabang Lomba
          </h2>
          <p className="text-sm sm:text-base text-[#F0DFC0]/70">
            Pilih kategori jenjang, filter bidang melalui grafik interaktif, dan
            daftarkan perwakilan terbaik sekolahmu.
          </p>
        </motion.div>

        {/* Bento Overview Analytics Dashboard (Inspired by Screen 3 Progress UI) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-4 mb-8"
        >
          {/* Large Interactive Bidang Bar-Chart Card */}
          <div className="col-span-2 lg:col-span-6 bento-surface rounded-3xl p-5 sm:p-6 border border-white/10">
            <div className="flex items-start justify-between gap-3 mb-5">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#F0DFC0] leading-none">
                  {DAFTAR_LOMBA.length}{" "}
                  <span className="text-sm font-semibold text-[#F0DFC0]/60">
                    Cabang
                  </span>
                </p>
                <p className="text-xs text-[#F0DFC0]/60 mt-1">
                  Klik batang bidang untuk memfilter lomba
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBidang(null)}
                className={`px-3 py-1 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer ${
                  selectedBidang === null
                    ? "bg-[#163D29] border-[#28734B] text-[#E9B83F]"
                    : "bg-white/[0.06] border-white/15 text-[#F0DFC0] hover:border-[#E9B83F]/50"
                }`}
              >
                {selectedBidang ? "Reset Filter ✕" : "5 Bidang Utama"}
              </button>
            </div>

            {/* 5 Pill-Bars */}
            <div className="grid grid-cols-5 gap-2.5 sm:gap-4 items-end h-32 pt-2">
              {bidangCounts.map((b) => {
                const isHighlighted =
                  selectedBidang === b.key || (selectedBidang === null && b.isMax);
                return (
                  <button
                    key={b.key}
                    type="button"
                    onClick={() =>
                      setSelectedBidang((prev) => (prev === b.key ? null : b.key))
                    }
                    className="group flex flex-col items-center gap-2 h-full justify-end cursor-pointer focus:outline-none"
                  >
                    <span
                      className={`text-[10px] font-bold tabular-nums transition-colors ${
                        isHighlighted ? "text-[#E9B83F]" : "text-[#F0DFC0]/55"
                      }`}
                    >
                      {b.count}
                    </span>
                    <div className="w-full max-w-[44px] h-24 rounded-2xl bg-white/[0.04] p-1 flex items-end overflow-hidden border border-white/[0.05] group-hover:border-[#E9B83F]/30 transition-colors">
                      <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: `${Math.max(b.pct, 26)}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className={`w-full rounded-xl transition-all duration-300 ${
                          isHighlighted
                            ? "bg-gradient-to-t from-[#28734B] via-[#5EA866] to-[#E9B83F] shadow-[0_0_20px_rgba(233,184,63,0.35)]"
                            : "bg-gradient-to-t from-white/10 to-white/20 group-hover:from-[#28734B]/60 group-hover:to-[#E9B83F]/60"
                        }`}
                      />
                    </div>
                    <span
                      className={`text-[11px] font-semibold transition-colors ${
                        isHighlighted ? "text-[#F0DFC0]" : "text-[#F0DFC0]/55"
                      }`}
                    >
                      {b.short}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom-Left Sub-Card: Skala & Prestasi Dotted Sparkline */}
          <div className="col-span-1 lg:col-span-3 bento-surface rounded-3xl p-4 sm:p-6 border border-white/10 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#F0DFC0]/60">
                Jangkauan Kompetisi
              </p>
              <p className="font-display text-xl sm:text-2xl font-extrabold text-[#F0DFC0] mt-1">
                Aceh &amp; Nas
              </p>
            </div>

            {/* Dot-Matrix Sparkline */}
            <div className="my-3 py-2 border-y border-white/[0.06]">
              <svg viewBox="0 0 146 42" className="w-full h-10 overflow-visible">
                {[12, 24, 36].map((y) => (
                  <line
                    key={y}
                    x1="4"
                    y1={y}
                    x2="142"
                    y2={y}
                    stroke="rgba(255,255,255,0.06)"
                    strokeDasharray="2 3"
                  />
                ))}
                {SPARKLINE_DOTS.map((d, i) => (
                  <circle key={i} cx={d.x} cy={d.y} r="3.2" fill={d.c} />
                ))}
              </svg>
            </div>

            <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#F0DFC0]/75">
              <TrendingUp className="w-3.5 h-3.5 text-[#E9B83F] shrink-0" />
              <span>Edisi ke-15 · Golden Ticket</span>
            </div>
          </div>

          {/* Bottom-Right Sub-Card: Segmented Pill Progress */}
          <div className="col-span-1 lg:col-span-3 bento-surface rounded-3xl p-4 sm:p-6 border border-white/10 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#F0DFC0]/60">
                Status Gelombang
              </p>
              <p className="font-display text-xl sm:text-2xl font-extrabold text-[#E9B83F] mt-1">
                Fase 01
              </p>
            </div>

            {/* Segmented Vertical Pill Meter (inspired by Streak 5 days UI) */}
            <div className="my-3">
              <div className="flex justify-between text-[10px] font-semibold text-[#F0DFC0]/50 mb-1.5">
                <span>Jan</span>
                <span>Feb</span>
              </div>
              <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
                {[1, 2, 3, 4, 5, 6, 7].map((seg) => {
                  const filled = seg <= 4;
                  return (
                    <div
                      key={seg}
                      className={`h-7 sm:h-8 rounded-md transition-all ${
                        filled
                          ? seg === 4
                            ? "bg-gradient-to-t from-[#E9B83F] to-[#EB7628] shadow-[0_0_12px_rgba(233,184,63,0.45)]"
                            : "bg-gradient-to-t from-[#28734B] to-[#5EA866]"
                          : "bg-white/[0.08]"
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            <p className="text-[11px] font-medium text-[#F0DFC0]/75">
              <span className="text-[#E9B83F] font-bold">Dibuka</span> · s/d 20 Jan &apos;27
            </p>
          </div>
        </motion.div>

        {/* Pill Tabs (Clean Screen 3 Segmented Control) & Search */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-6">
          <div className="relative overflow-x-auto no-scrollbar flex items-center gap-1 bg-[#211209] bg-batik-micro p-1.5 rounded-full border border-[#E9B83F]/20 shadow-lg">
            {FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`relative whitespace-nowrap px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-sm font-semibold transition-colors cursor-pointer shrink-0 ${
                    isActive
                      ? "text-white"
                      : "text-[#F0DFC0]/65 hover:text-[#F0DFC0]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeTabBg"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#C9362B] to-[#EB7628] shadow-[0_0_18px_rgba(201,54,43,0.45)]"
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
            <Search className="w-4 h-4 text-[#E9B83F] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari lomba (Matematika, Ratoh...)"
              className="w-full pl-11 pr-10 py-2.5 rounded-full bg-black/35 backdrop-blur-md border border-white/10 text-sm text-[#F0DFC0] placeholder:text-[#F0DFC0]/40 focus:outline-none focus:border-[#C9362B] transition-all"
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

        {/* Result Count & Active Bidang Chip */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          <p className="text-xs font-medium text-[#F0DFC0]/65">
            Menampilkan{" "}
            <span className="text-[#E9B83F] font-bold">
              {filteredLomba.length}
            </span>{" "}
            cabang lomba
            {activeTab !== "Semua" ? ` · Kategori ${activeTab}` : ""}
            {selectedBidang ? ` · Bidang ${selectedBidang}` : ""}
          </p>
        </div>

        {/* Grid */}
        {filteredLomba.length === 0 ? (
          <div className="text-center py-16 rounded-2xl bg-white/[0.03] border border-dashed border-white/15">
            <p className="font-display text-lg font-bold text-[#F0DFC0] mb-1">
              Lomba tidak ditemukan
            </p>
            <p className="text-sm text-[#F0DFC0]/60">
              Coba ubah kata kunci pencarian atau reset filter bidang.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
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
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#C9362B] to-[#EB7628] text-white font-bold text-sm shadow-[0_0_25px_rgba(201,54,43,0.4)] transition-colors"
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
