import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Outfit, Cinzel } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  weight: ["700", "900"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "PASCAL XV",
  description:
    "PASCAL XV adalah ajang kompetisi bergengsi antar siswa SD/MI, SMP/MTs, SMA/MA/SMK, dan Umum se-Provinsi Aceh & Nasional dengan tema Nusantara Vibrant Heritage.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "PASCAL XV",
  },
  openGraph: {
    title: "PASCAL XV",
    description:
      "Kompetisi Sains, Seni, Bahasa, dan Keagamaan Antar Pelajar SD/MI, SMP/MTs, SMA/MA & Umum Se-Provinsi Aceh & Nasional.",
    type: "website",
    locale: "id_ID",
  },
};

export const viewport: Viewport = {
  themeColor: "#0E291B",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${outfit.variable} ${cinzel.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#0E291B] text-[#F0DFC0] selection:bg-[#C9362B] selection:text-[#F0DFC0]">
        {children}
      </body>
    </html>
  );
}
