"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { TIMELINE_PASCAL, FAQ_PASCAL } from "@/data/event";
import { NusantaraDivider } from "@/components/NusantaraOrnaments";

export default function TimelineFaqSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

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
              puncak penganugerahan juara.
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
                const isActive = item.status === "active";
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
                      {isActive ? (
                        <span className="relative flex h-4 w-4">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#EB7628] opacity-75" />
                          <span className="relative inline-flex rounded-full h-4 w-4 bg-gradient-to-br from-[#EB7628] to-[#C9362B] ring-4 ring-[#C9362B]/30 shadow-[0_0_16px_rgba(235,118,40,0.85)]" />
                        </span>
                      ) : (
                        <span className="h-3.5 w-3.5 rounded-full bg-[#0E291B] border-2 border-[#E9B83F]/50" />
                      )}
                    </div>

                    {/* Timeline Card */}
                    <div
                      className={`rounded-2xl p-5 sm:p-6 border transition-all ${
                        isActive
                          ? "bg-gradient-to-br from-[#163D29] via-[#1A3528] to-[#241814] border-[#E9B83F]/75 shadow-[0_0_32px_rgba(233,184,63,0.18)] ring-1 ring-[#E9B83F]/25"
                          : isEmerald
                            ? "bg-[#163D29]/75 border-[#28734B]/50 opacity-85 hover:opacity-100"
                            : "bg-[#4A1F1A]/75 border-[#8D3F35]/50 opacity-85 hover:opacity-100"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-2">
                          <span
                            className={`px-3 py-1 rounded-full text-[11px] font-bold ${
                              isActive
                                ? "bg-gradient-to-r from-[#C9362B] to-[#EB7628] text-white shadow-[0_0_14px_rgba(201,54,43,0.45)]"
                                : "bg-white/10 text-[#F0DFC0]"
                            }`}
                          >
                            {item.fase}
                          </span>
                          {isActive && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#E9B83F]/15 text-[#E9B83F] border border-[#E9B83F]/35">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#EB7628] animate-pulse" />
                              Sedang Berjalan
                            </span>
                          )}
                        </div>
                        <span
                          className={`text-xs font-semibold ${
                            isActive ? "text-[#E9B83F]" : "text-[#E9B83F]/80"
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
