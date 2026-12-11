"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Download,
  ExternalLink,
  BookOpen,
  CalendarClock,
  FileCheck2,
  ImageDown,
  FolderOpen,
  Loader2,
} from "lucide-react";
import { DOKUMEN_PASCAL, type DokumenItem } from "@/data/event";
import { JUKNIS_UTAMA_URL } from "@/data/lomba";
import { NusantaraDivider } from "@/components/ui/NusantaraOrnaments";

async function fetchDocumentBlob(
  primaryUrl: string,
  fallbackUrl: string,
  mimeType: string
): Promise<Blob> {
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
      // Fallback to next candidate URL
    }
  }
  throw new Error("Dokumen gagal dimuat");
}

export default function DokumenSection() {
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [previewingId, setPreviewingId] = useState<string | null>(null);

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

  return (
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
            Unduh buku petunjuk teknis lengkap, susunan acara pelaksanaan, serta
            format berkas administrasi resmi PASCAL XV.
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

                  <h3 className="font-display text-lg sm:text-xl font-bold text-white tracking-tight leading-snug mb-2">
                    {doc.judul}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#F0DFC0]/75 leading-relaxed mb-5">
                    {doc.deskripsi}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] font-semibold tracking-wide text-[#E9B83F]/85 mb-3.5">
                    {doc.info_file}
                  </p>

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
                  "/images/logo-pascal-xv.png",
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
  );
}
