import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Outfit } from "next/font/google";
import { EVENT_CONFIG } from "@/data/event";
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

const SITE_URL = "https://pascal-xv.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "PASCAL XV: Kompetisi Pelajar Aceh & Nasional | SMAN 10 Fajar Harapan",
  description:
    "PASCAL XV (Parade of Art, Science, and Religion) oleh SMAN 10 Fajar Harapan Banda Aceh. Kompetisi pelajar SMP/MTs, SMA/MA/SMK, dan Umum se-Aceh & Nasional bertema Nusantara Vibrant Heritage.",
  alternates: {
    canonical: "/",
  },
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
    title: "PASCAL XV: Kompetisi Pelajar Aceh & Nasional | SMAN 10 Fajar Harapan",
    description:
      "29 cabang lomba sains, seni budaya Nusantara, bahasa, dan keagamaan se-Aceh & Nasional oleh SMAN 10 Fajar Harapan Banda Aceh.",
    url: SITE_URL,
    siteName: "PASCAL XV",
    type: "website",
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: "PASCAL XV: Kompetisi Pelajar Aceh & Nasional",
    description:
      "Kompetisi pelajar SMP/MTs, SMA/MA/SMK, dan Umum se-Aceh & Nasional oleh SMAN 10 Fajar Harapan Banda Aceh.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B1B12",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const eventJsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: `${EVENT_CONFIG.nama} — ${EVENT_CONFIG.tema}`,
  description:
    "Kompetisi sains, seni, bahasa, dan keagamaan untuk pelajar SMP/MTs, SMA/MA/SMK, dan Umum se-Aceh dan Nasional.",
  startDate: EVENT_CONFIG.jadwal.openingIso,
  endDate: EVENT_CONFIG.jadwal.closingIso,
  eventAttendanceMode: "https://schema.org/MixedEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  location: {
    "@type": "Place",
    name: EVENT_CONFIG.penyelenggara,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jl. Fajar Harapan No. 1",
      addressLocality: "Banda Aceh",
      addressRegion: "Aceh",
      addressCountry: "ID",
    },
  },
  organizer: {
    "@type": "Organization",
    name: EVENT_CONFIG.penyelenggara,
    url: SITE_URL,
  },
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
      <body className="min-h-full flex flex-col bg-[var(--bg-page)] text-[var(--text-primary)] selection:bg-[var(--color-saga)] selection:text-[var(--color-krem)]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
