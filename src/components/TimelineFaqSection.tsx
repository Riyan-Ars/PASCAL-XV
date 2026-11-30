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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {TIMELINE_PASCAL.map((item, index) => (
              <motion.div
                key={item.fase}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className={`rounded-2xl p-6 border transition-all shadow-lg ${
                  index % 2 === 0
                    ? "bg-[#163D29] border-[#28734B]/60"
                    : "bg-[#4A1F1A] border-[#8D3F35]/60"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`px-3 py-1 rounded-full text-[11px] font-bold ${
                      item.status === "active"
                        ? "bg-[#C9362B] text-white"
                        : "bg-white/10 text-[#F0DFC0]"
                    }`}
                  >
                    {item.fase}
                  </span>
                  <span className="text-xs font-semibold text-[#E9B83F]">
                    {item.tanggal}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold tracking-tight text-[#F0DFC0] mb-2">
                  {item.judul}
                </h3>
                <p className="text-xs sm:text-sm text-[#F0DFC0]/70 leading-relaxed">
                  {item.deskripsi}
                </p>
              </motion.div>
            ))}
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
                <div
                  key={idx}
                  className="rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/10 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-[#F0DFC0] hover:text-white transition-colors cursor-pointer"
                  >
                    <span>{faq.pertanyaan}</span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#C9362B]" : "text-[#E9B83F]"
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-4 text-xs sm:text-sm text-[#F0DFC0]/75 leading-relaxed border-t border-white/10 pt-3">
                          {faq.jawaban}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
