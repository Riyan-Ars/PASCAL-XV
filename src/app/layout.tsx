import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Outfit } from "next/font/google";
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

export const metadata: Metadata = {
  title: "PASCAL XV | Nusantara Vibrant Heritage — SMAN 10 Fajar Harapan",
  description:
    "PASCAL XV adalah ajang kompetisi bergengsi antar siswa SMP/MTs, SMA/MA/SMK se-Provinsi Aceh & Nasional dengan tema Nusantara Vibrant Heritage.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "PASCAL XV",
  },
  icons: {
    icon: [
      { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "PASCAL XV — Nusantara Vibrant Heritage",
    description:
      "Kompetisi Sains, Seni, Bahasa, dan Keagamaan Antar Siswa Se-Provinsi Aceh & Nasional.",
    type: "website",
    locale: "id_ID",
  },
};

export const viewport: Viewport = {
  themeColor: "#110F0E",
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
      className={`${plusJakarta.variable} ${outfit.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#160E08] text-[#F0DFC0] selection:bg-[#C9362B] selection:text-[#F0DFC0]">
        {children}
      </body>
    </html>
  );
}
