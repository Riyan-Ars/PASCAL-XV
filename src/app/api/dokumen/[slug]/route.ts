import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse, type NextRequest } from "next/server";

export const runtime = "nodejs";

interface DocMeta {
  filePath: string;
  filename: string;
  contentType: string;
}

function resolveDoc(slug: string): DocMeta | null {
  switch (slug) {
    case "buku-juknis":
      return {
        filePath: path.join(
          process.cwd(),
          "public",
          "docs",
          "buku-juknis-pascal-xv.pdf"
        ),
        filename: "Buku-Juknis-PASCAL-XV.pdf",
        contentType: "application/pdf",
      };
    case "susunan-acara":
      return {
        filePath: path.join(
          process.cwd(),
          "public",
          "docs",
          "susunan-acara-pascal-xv.pdf"
        ),
        filename: "Susunan-Acara-PASCAL-XV.pdf",
        contentType: "application/pdf",
      };
    case "lembar-orisinalitas":
      return {
        filePath: path.join(
          process.cwd(),
          "public",
          "docs",
          "lembar-pernyataan-orisinalitas-karya-pascal-xv.pdf"
        ),
        filename: "Lembar-Pernyataan-Orisinalitas-Karya-PASCAL-XV.pdf",
        contentType: "application/pdf",
      };
    case "logo-pascal":
      return {
        filePath: path.join(
          process.cwd(),
          "public",
          "images",
          "logo-pascal-xv-final.png"
        ),
        filename: "Logo-Resmi-PASCAL-XV.png",
        contentType: "image/png",
      };
    default:
      return null;
  }
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const doc = resolveDoc(slug);

  if (!doc) {
    return NextResponse.json(
      { error: "Dokumen tidak ditemukan" },
      { status: 404 }
    );
  }

  try {
    const buffer = await readFile(doc.filePath);
    const body = new Uint8Array(
      buffer.buffer,
      buffer.byteOffset,
      buffer.byteLength
    );
    const isInlineView = request.nextUrl.searchParams.get("view") === "1";
    const dispositionType = isInlineView ? "inline" : "attachment";

    return new Response(body, {
      status: 200,
      headers: {
        "Content-Type": doc.contentType,
        "Content-Disposition": `${dispositionType}; filename="${doc.filename}"`,
        "Content-Length": String(body.byteLength),
        "Cache-Control": "no-cache",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Gagal membaca berkas dokumen" },
      { status: 500 }
    );
  }
}
