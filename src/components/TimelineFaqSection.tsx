"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Check,
  Download,
  ExternalLink,
  BookOpen,
  CalendarClock,
  FileCheck2,
  ImageDown,
  FolderOpen,
  Loader2,
} from "lucide-react";
import {
  TIMELINE_PASCAL,
  DOKUMEN_PASCAL,
  FAQ_PASCAL,
  type TimelineItem,
  type DokumenItem,
} from "@/data/event";
import { JUKNIS_UTAMA_URL } from "@/data/lomba";
import { NusantaraDivider } from "@/components/NusantaraOrnaments";

type ComputedPhaseStatus = "completed" | "active" | "next" | "upcoming";

function subscribeMinuteClock(callback: () => void) {
  const id = window.setInterval(callback, 60_000);
  return () => window.clearInterval(id);
}

function getClientMinuteSnapshot(): number | null {
  return Math.floor(Date.now() / 60_000) * 60_000;
}

function getServerSnapshot(): number | null {
  return null;
}

function resolveTimelineStatuses(
  items: TimelineItem[],
  nowMs: number | null
): ComputedPhaseStatus[] {
  if (nowMs === null) {
    return items.map((_, idx) => (idx === 0 ? "next" : "upcoming"));
  }

  const raw: ("completed" | "active" | "upcoming")[] = items.map((item) => {
    const startMs = Date.parse(item.mulai);
    const endMs = Date.parse(item.selesai);
    if (nowMs > endMs) return "completed";
    if (nowMs >= startMs && nowMs <= endMs) return "active";
    return "upcoming";
  });

  const hasAnyActive = raw.includes("active");
  let nextAssigned = false;

  return raw.map((st) => {
    if (st === "active" || st === "completed") return st;
    if (!hasAnyActive && !nextAssigned) {
      nextAssigned = true;
      return "next";
    }
    return "upcoming";
  });
}

export default function TimelineFaqSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [previewingId, setPreviewingId] = useState<string | null>(null);
  const nowMs = useSyncExternalStore(
    subscribeMinuteClock,
    getClientMinuteSnapshot,
    getServerSnapshot
  );

  // Clean up any stale service worker & runtime caches in local development
  useEffect(() => {
    if (
      process.env.NODE_ENV === "development" &&
      typeof navigator !== "undefined" &&
      "serviceWorker" in navigator
    ) {
      navigator.serviceWorker
        .getRegistrations()
        .then((regs) => regs.forEach((r) => r.unregister()))
        .catch(() => {});
      if (typeof caches !== "undefined") {
        caches
          .keys()
          .then((keys) => keys.forEach((k) => caches.delete(k)))
          .catch(() => {});
      }
    }
  }, []);

  const fetchDocumentBlob = async (
    primaryUrl: string,
    fallbackUrl: string,
    mimeType: string
  ): Promise<Blob> => {
    for (const candidate of [primaryUrl, fallbackUrl]) {
      try {
        const res = await fetch(candidate, { cache: "no-store" });
        if (!res.ok) continue;
        const ct = res.headers.get("content-type") ?? "";
        if (ct.includes("text/html")) continue;
        const ab = await res.arrayBuffer();
        if (ab.byteLength > 0) {
          return new Blob([ab], { type: mimeType });
        }
      } catch {
        // try next candidate
      }
    }
    throw new Error("Dokumen gagal dimuat");
  };

  const triggerBlobDownload = async (
    id: string,
    primaryUrl: string,
    fallbackUrl: string,
    filename: string,
    mimeType: string
  ) => {
    if (downloadingId) return;
    setDownloadingId(id);
    try {
      const blob = await fetchDocumentBlob(primaryUrl, fallbackUrl, mimeType);
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 30_000);
    } catch {
      window.location.assign(primaryUrl);
    } finally {
      setDownloadingId(null);
    }
  };

  const handleDocPreview = async (
    e: React.MouseEvent<HTMLAnchorElement>,
    doc: DokumenItem
  ) => {
    e.preventDefault();
    if (previewingId) return;
    const win = window.open("", "_blank");
    if (win) {
      win.document.title = doc.judul;
      win.document.body.style.margin = "0";
      win.document.body.style.background = "#0E291B";
      win.document.body.style.color = "#F0DFC0";
      win.document.body.style.fontFamily = "system-ui, sans-serif";
      win.document.body.style.display = "flex";
      win.document.body.style.alignItems = "center";
      win.document.body.style.justifyContent = "center";
      win.document.body.style.height = "100vh";
      win.document.body.innerHTML = `<p style="font-size:14px;letter-spacing:0.04em">Memuat <strong>${doc.judul}</strong>...</p>`;
    }
    setPreviewingId(doc.id);
    try {
      const blob = await fetchDocumentBlob(
        doc.download_url,
        doc.view_url,
        "application/pdf"
      );
      const blobUrl = URL.createObjectURL(blob);
      if (win && !win.closed) {
        win.location.replace(blobUrl);
      } else {
        window.open(blobUrl, "_blank");
      }
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 300_000);
    } catch {
      if (win && !win.closed) {
        win.location.replace(doc.view_url);
      }
    } finally {
      setPreviewingId(null);
    }
  };

  const phaseStatuses = useMemo(
    () => resolveTimelineStatuses(TIMELINE_PASCAL, nowMs),
    [nowMs]
  );

  return (
    <>
      {/* Timeline Section */}
      <section id="timeline" className="py-14 sm:py-24">
        <div className="mb-10">
          <NusantaraDivider />
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/[0.06] border border-[#E9B83F]/30 text-[#E9B83F] text-[11px] font-bold uppercase tracking-[0.2em] mb-3">
              Jadwal Pelaksanaan
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.15] pb-1.5 bg-gradient-to-r from-[#F0DFC0] via-white to-[#E9B83F] bg-clip-text text-transparent mb-2">
              Timeline PASCAL XV
            </h2>
            <p className="text-sm sm:text-base text-[#F0DFC0]/70">
              Catat tanggal penting mulai dari pembukaan pendaftaran hingga
              pengumuman pemenang PASCAL XV.
            </p>
          </div>

          <div className="relative max-w-3xl mx-auto pl-9 sm:pl-12">
            {/* Vertical Connecting Line */}
            <div
              aria-hidden="true"
              className="absolute left-[13px] sm:left-[17px] top-7 bottom-7 w-0.5 bg-gradient-to-b from-[#C9362B] via-[#E9B83F]/50 to-[#8D3F35]/30 rounded-full"
            />

            <div className="space-y-5 sm:space-y-6">
              {TIMELINE_PASCAL.map((item, index) => {
                const status = phaseStatuses[index];
                const isHighlighted = status === "active" || status === "next";
                const isCompleted = status === "completed";
                const isEmerald = index % 2 === 0;

                return (
                  <motion.div
                    key={item.fase}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                    className="relative"
                  >
                    {/* Timeline Node Marker on the vertical line */}
                    <div
                      aria-hidden="true"
                      className="absolute -left-9 sm:-left-12 top-6 w-7 sm:w-9 flex items-center justify-center"
                    >
                      {status === "active" ? (
                        <span className="relative flex h-4 w-4">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#EB7628] opacity-75" />
                          <span className="relative inline-flex rounded-full h-4 w-4 bg-gradient-to-br from-[#EB7628] to-[#C9362B] ring-4 ring-[#C9362B]/30 shadow-[0_0_16px_rgba(235,118,40,0.85)]" />
                        </span>
                      ) : status === "next" ? (
                        <span className="relative inline-flex rounded-full h-4 w-4 bg-[#E9B83F] ring-4 ring-[#E9B83F]/25 shadow-[0_0_12px_rgba(233,184,63,0.7)]" />
                      ) : isCompleted ? (
                        <span className="inline-flex items-center justify-center h-4 w-4 rounded-full bg-[#28734B] border border-[#86EFAC]/60 text-white">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </span>
                      ) : (
                        <span className="h-3.5 w-3.5 rounded-full bg-[#0E291B] border-2 border-[#E9B83F]/50" />
                      )}
                    </div>

                    {/* Timeline Card */}
                    <div
                      className={`rounded-2xl p-5 sm:p-6 border transition-all ${
                        isHighlighted
                          ? "bg-gradient-to-br from-[#163D29] via-[#1A3528] to-[#241814] border-[#E9B83F]/75 shadow-[0_0_32px_rgba(233,184,63,0.18)] ring-1 ring-[#E9B83F]/25"
                          : isCompleted
                            ? "bg-[#0D2418]/70 border-[#28734B]/45 opacity-75 hover:opacity-95"
                            : isEmerald
                              ? "bg-[#163D29]/75 border-[#28734B]/50 opacity-85 hover:opacity-100"
                              : "bg-[#4A1F1A]/75 border-[#8D3F35]/50 opacity-85 hover:opacity-100"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-2">
                          <span
                            className={`px-3 py-1 rounded-full text-[11px] font-bold ${
                              isHighlighted
                                ? "bg-gradient-to-r from-[#C9362B] to-[#EB7628] text-white shadow-[0_0_14px_rgba(201,54,43,0.45)]"
                                : isCompleted
                                  ? "bg-[#28734B]/35 text-[#86EFAC] border border-[#28734B]/60"
                                  : "bg-white/10 text-[#F0DFC0]"
                            }`}
                          >
                            {item.fase}
                          </span>

                          {status === "active" && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#E9B83F]/15 text-[#E9B83F] border border-[#E9B83F]/35">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#EB7628] animate-pulse" />
                              Sedang Berjalan
                            </span>
                          )}

                          {status === "next" && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#E9B83F]/15 text-[#FFF3A8] border border-[#E9B83F]/35">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#E9B83F]" />
                              Tahap Berikutnya
                            </span>
                          )}

                          {isCompleted && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#28734B]/20 text-[#86EFAC] border border-[#28734B]/40">
                              Selesai
                            </span>
                          )}
                        </div>

                        <span
                          className={`text-xs font-semibold ${
                            isHighlighted ? "text-[#E9B83F]" : "text-[#E9B83F]/80"
                          }`}
                        >
                          {item.tanggal}
                        </span>
                      </div>
                      <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#F0DFC0] mb-2">
                        {item.judul}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#F0DFC0]/75 leading-relaxed">
                        {item.deskripsi}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Download Dokumen Resmi Section — right between Timeline and FAQ */}
      <section id="dokumen" className="py-14 sm:py-24">
        <div className="mb-10">
          <NusantaraDivider />
        </div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#163D29]/80 border border-[#E9B83F]/30 text-[#E9B83F] text-[11px] font-bold uppercase tracking-[0.2em] mb-3">
              Berkas &amp; Panduan Resmi
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.15] pb-1.5 bg-gradient-to-r from-[#F0DFC0] via-white to-[#E9B83F] bg-clip-text text-transparent mb-2">
              Unduh Dokumen
            </h2>
            <p className="text-sm sm:text-base text-[#F0DFC0]/75">
              Unduh buku petunjuk teknis lengkap, susunan acara pelaksanaan,
              serta format berkas administrasi resmi PASCAL XV.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {DOKUMEN_PASCAL.map((doc, idx) => {
              const IconComp =
                doc.id === "buku-juknis"
                  ? BookOpen
                  : doc.id === "susunan-acara"
                    ? CalendarClock
                    : FileCheck2;

              return (
                <motion.div
                  key={doc.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.38, delay: idx * 0.08 }}
                  className={`relative rounded-2xl p-5 sm:p-6 border flex flex-col justify-between transition-all ${
                    doc.utama
                      ? "bg-gradient-to-b from-[#133623]/95 to-[#0B1F15]/95 border-[#E9B83F]/45 shadow-[0_12px_32px_rgba(0,0,0,0.38)]"
                      : "bg-[#0A1D13]/90 hover:bg-[#102A1C]/95 border-[#E9B83F]/20 hover:border-[#E9B83F]/40 shadow-[0_8px_24px_rgba(0,0,0,0.28)]"
                  }`}
                >
                  <div>
                    {/* Top Row: Icon + Category Badge */}
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center border ${
                          doc.utama
                            ? "bg-[#E9B83F]/15 border-[#E9B83F]/40 text-[#FFF3A8]"
                            : "bg-[#163D29]/70 border-[#28734B]/50 text-[#E9B83F]"
                        }`}
                      >
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${
                          doc.utama
                            ? "bg-[#C9362B] text-white border-[#E9B83F]/30"
                            : "bg-white/[0.06] text-[#F0DFC0]/85 border-white/10"
                        }`}
                      >
                        {doc.kategori}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white tracking-tight leading-snug mb-2">
                      {doc.judul}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#F0DFC0]/75 leading-relaxed mb-5">
                      {doc.deskripsi}
                    </p>
                  </div>

                  <div>
                    {/* File Metadata */}
                    <p className="text-[11px] font-semibold tracking-wide text-[#E9B83F]/85 mb-3.5">
                      {doc.info_file}
                    </p>

                    {/* Actions: Direct Download + View in Browser */}
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          void triggerBlobDownload(
                            doc.id,
                            doc.download_url,
                            doc.view_url,
                            doc.download_filename,
                            "application/pdf"
                          )
                        }
                        disabled={downloadingId === doc.id}
                        aria-busy={downloadingId === doc.id}
                        className={`flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-colors cursor-pointer disabled:opacity-75 ${
                          doc.utama
                            ? "bg-[#C9362B] hover:bg-[#D93F33] text-white shadow-[0_6px_20px_rgba(201,54,43,0.38)]"
                            : "bg-[#28734B] hover:bg-[#318A5B] text-white"
                        }`}
                      >
                        {downloadingId === doc.id ? (
                          <>
                            <Loader2 className="w-4 h-4 shrink-0 animate-spin" />
                            <span>Mengunduh...</span>
                          </>
                        ) : (
                          <>
                            <Download className="w-4 h-4 shrink-0" />
                            <span>Unduh PDF</span>
                          </>
                        )}
                      </button>
                      <a
                        href={doc.view_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => void handleDocPreview(e, doc)}
                        aria-label={`Lihat ${doc.judul}`}
                        className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white/[0.07] hover:bg-white/[0.14] border border-white/15 text-[#F0DFC0] font-semibold text-xs sm:text-sm transition-colors"
                      >
                        {previewingId === doc.id ? (
                          <Loader2 className="w-4 h-4 animate-spin text-[#E9B83F]" />
                        ) : (
                          <>
                            <span>Lihat</span>
                            <ExternalLink className="w-3.5 h-3.5 text-[#E9B83F]" />
                          </>
                        )}
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Secondary Strip: Official PASCAL XV Logo PNG (for Poster/Film participants) & Google Drive Folder */}
          <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 sm:px-5 py-3.5 rounded-2xl bg-[#0B1E14]/80 border border-[#E9B83F]/15">
            <p className="text-xs sm:text-sm text-[#F0DFC0]/75">
              Butuh aset logo resmi PASCAL XV (untuk lomba Desain Poster / Film
              Pendek) atau akses via Google Drive?
            </p>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() =>
                  void triggerBlobDownload(
                    "logo-pascal",
                    "/api/dokumen/logo-pascal",
                    "/images/logo-pascal-xv-final.png",
                    "Logo-Resmi-PASCAL-XV.png",
                    "image/png"
                  )
                }
                disabled={downloadingId === "logo-pascal"}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E9B83F] hover:text-[#FFF3A8] transition-colors cursor-pointer disabled:opacity-75"
              >
                <ImageDown className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {downloadingId === "logo-pascal"
                    ? "Mengunduh Logo..."
                    : "Logo PASCAL XV (PNG)"}
                </span>
              </button>
              <span className="text-[#F0DFC0]/25">•</span>
              <a
                href={JUKNIS_UTAMA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#86EFAC] hover:text-white transition-colors"
              >
                <FolderOpen className="w-3.5 h-3.5 shrink-0" />
                <span>Folder Google Drive</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-14 sm:py-24">
        <div className="mb-10">
          <NusantaraDivider />
        </div>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/[0.06] border border-[#E9B83F]/30 text-[#E9B83F] text-[11px] font-bold uppercase tracking-[0.2em] mb-3">
              Pusat Informasi
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.15] pb-1.5 bg-gradient-to-r from-[#F0DFC0] via-white to-[#E9B83F] bg-clip-text text-transparent mb-2">
              Pertanyaan Umum
            </h2>
            <p className="text-sm sm:text-base text-[#F0DFC0]/70">
              Jawaban cepat seputar pendaftaran, ketentuan peserta, dan
              pelaksanaan PASCAL XV.
            </p>
          </div>

          <div className="space-y-3">
            {FAQ_PASCAL.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <motion.div
                  key={idx}
                  layout
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative rounded-2xl bg-[#0B1F15]/90 backdrop-blur-xl border overflow-hidden transition-all duration-300 ease-out ${
                    isOpen
                      ? "border-[#E9B83F]/60 shadow-[0_14px_36px_rgba(201,54,43,0.32)] scale-[1.01]"
                      : "border-[#E9B83F]/15 shadow-[0_8px_24px_rgba(0,0,0,0.3)] hover:border-[#E9B83F]/35"
                  }`}
                >
                  {/* Smooth Orange Gradient Overlay when active */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-r from-[#C9362B] via-[#DC5729] to-[#EB7628] transition-opacity duration-300 ease-out ${
                      isOpen ? "opacity-100" : "opacity-0"
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className={`relative z-10 w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base transition-colors duration-300 cursor-pointer ${
                      isOpen
                        ? "text-white"
                        : "text-[#F0DFC0] hover:text-white"
                    }`}
                  >
                    <span>{faq.pertanyaan}</span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen
                          ? "rotate-180 text-white scale-110"
                          : "text-[#E9B83F]"
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.32,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="relative z-10 overflow-hidden"
                      >
                        <div className="px-5 pb-4 text-xs sm:text-sm text-white/95 leading-relaxed border-t border-white/20 pt-3">
                          {faq.jawaban}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
