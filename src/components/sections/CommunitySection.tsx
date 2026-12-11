import { MessageCircle, Megaphone, ArrowUpRight } from "lucide-react";
import { KOMUNITAS_PASCAL } from "@/data/event";
import { NusantaraDivider } from "@/components/ui/NusantaraOrnaments";

export default function CommunitySection() {
  return (
    <section id="komunitas" className="relative z-10 pt-8 pb-16 sm:pt-12 sm:pb-20">
      <div className="mb-10">
        <NusantaraDivider />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#E9B83F]/30 bg-gradient-to-br from-[#123522] via-[#0E2619] to-[#2B110E] p-6 sm:p-10 lg:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-batik-micro opacity-35"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-7 lg:gap-10">
            <div className="max-w-2xl text-center lg:text-left">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/25 border border-[#E9B83F]/35 text-[#E9B83F] text-[11px] font-bold uppercase tracking-[0.18em] mb-3.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80]" />
                WhatsApp Community &amp; Saluran Resmi
              </span>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight mb-3">
                {KOMUNITAS_PASCAL.judul}
              </h2>
              <p className="text-sm sm:text-base text-[#F0DFC0]/80 leading-relaxed">
                {KOMUNITAS_PASCAL.subjudul}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center justify-center gap-3 shrink-0">
              <a
                href={KOMUNITAS_PASCAL.grup_whatsapp_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-6 py-3.5 rounded-2xl bg-[#28734B] hover:bg-[#318A5B] text-white border border-[#E9B83F]/30 font-bold text-sm sm:text-base shadow-[0_10px_28px_rgba(0,0,0,0.4)] transition-all hover:-translate-y-0.5"
              >
                <MessageCircle className="w-5 h-5 text-[#FFF3A8] shrink-0" />
                <span>Gabung Grup Komunitas</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>

              {KOMUNITAS_PASCAL.saluran_info_url && (
                <a
                  href={KOMUNITAS_PASCAL.saluran_info_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-6 py-3.5 rounded-2xl bg-[#C9362B] hover:bg-[#D93F33] text-white border border-[#E9B83F]/25 font-bold text-sm sm:text-base shadow-[0_10px_28px_rgba(0,0,0,0.4)] transition-all hover:-translate-y-0.5"
                >
                  <Megaphone className="w-4 h-4 text-[#FFF3A8] shrink-0" />
                  <span>Saluran Informasi</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
