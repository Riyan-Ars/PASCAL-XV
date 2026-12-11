import Link from "next/link";
import { WifiOff, Home } from "lucide-react";

export default function OfflinePage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-pascal-heritage text-[#F0DFC0] px-6 py-12">
      <div className="max-w-md w-full bg-white/[0.05] backdrop-blur-xl border border-white/15 rounded-3xl p-8 text-center shadow-2xl">
        <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-[#C9362B]/20 border border-[#C9362B]/40 flex items-center justify-center text-[#C9362B]">
          <WifiOff className="w-8 h-8" />
        </div>
        <h1 className="font-display text-2xl font-bold text-[#F0DFC0] mb-2">
          Kamu Sedang Offline
        </h1>
        <p className="text-sm text-[#F0DFC0]/70 mb-6 leading-relaxed">
          Koneksi internet terputus. Halaman utama dan daftar cabang lomba
          PASCAL XV tetap dapat diakses dari cache perangkatmu.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-[#C9362B] text-[#F0DFC0] font-bold hover:bg-[#b52f25] transition-colors"
        >
          <Home className="w-4 h-4" />
          Kembali ke Beranda
        </Link>
      </div>
    </main>
  );
}
