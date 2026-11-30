import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#0B1B12",
          color: "#F0DFC0",
          border: "8px solid #28734B",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "24px",
            fontWeight: 700,
            color: "#E9B83F",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          <span>Edisi ke-15 · Sejak 2011 · Nusantara Vibrant Heritage</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "92px",
              fontWeight: 900,
              lineHeight: 1.05,
              display: "flex",
              gap: "20px",
            }}
          >
            <span>PASCAL</span>
            <span style={{ color: "#E9B83F" }}>XV</span>
          </div>
          <div style={{ fontSize: "34px", fontWeight: 700, color: "#F0DFC0" }}>
            SMAN 10 Fajar Harapan · Aceh &amp; Nasional
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#DEC9A4",
              maxWidth: "920px",
              lineHeight: 1.45,
            }}
          >
            Kompetisi sains, seni, bahasa, dan keagamaan untuk pelajar SMP/MTs,
            SMA/MA/SMK, dan Umum. 29 cabang lomba.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid rgba(240, 223, 192, 0.2)",
            paddingTop: "24px",
            fontSize: "24px",
          }}
        >
          <span style={{ color: "#E9B83F", fontWeight: 700 }}>
            Pendaftaran: 1 – 20 Jan 2027
          </span>
          <span
            style={{
              background: "#C9362B",
              color: "#F0DFC0",
              padding: "12px 28px",
              borderRadius: "999px",
              fontWeight: 800,
            }}
          >
            Daftar Sekarang
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
