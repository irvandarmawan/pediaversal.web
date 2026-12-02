// Helper teks: hitung kata & estimasi waktu baca.
// Sumber kebenaran: docs/04-seo-dan-ai.md §5.2 (`wordCount`), docs/03-desain.md §3 (penanda waktu baca).

/** Kecepatan baca manusia dewasa untuk teks Indonesia, kata per menit. */
export const KATA_PER_MENIT = 200;

/**
 * Bersihkan body Markdown/MDX supaya yang dihitung hanya kata yang dibaca manusia:
 * frontmatter, blok kode berpagar, komentar, tag JSX/HTML, dan sintaks markdown dibuang.
 * Gambar dihitung lewat `alt`-nya karena itu pun bagian dari teks.
 */
export function bersihkanMarkdown(body: string): string {
  return (
    body
      // Frontmatter YAML
      .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '')
      // Blok kode berpagar
      .replace(/```[\s\S]*?```/g, ' ')
      .replace(/~~~[\s\S]*?~~~/g, ' ')
      // Import / ekspor MDX & komentar JSX
      .replace(/^\s*(import|export)\s.+$/gm, ' ')
      .replace(/\{\/\*[\s\S]*?\*\/\}/g, ' ')
      // Tag HTML/JSX (komponen MDX ikut hilang, teks anaknya tetap)
      .replace(/<\/?[A-Za-z][^>]*>/g, ' ')
      // Tautan markdown → teks tautan
      .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
      // Penekanan, kode inline, heading, kutipan, daftar
      .replace(/[`*_>#|~]/g, ' ')
      .replace(/^\s*[-+]\s+/gm, ' ')
      .replace(/^\s*\d+\.\s+/gm, ' ')
      // Tabel pemisah (--- | ---)
      .replace(/[-:]{3,}/g, ' ')
  );
}

/** Jumlah kata yang dibaca manusia. */
export function hitungKata(body: string): number {
  const bersih = bersihkanMarkdown(body);
  const kata = bersih.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu);
  return kata ? kata.length : 0;
}

/** Estimasi waktu baca dalam menit, minimal 1. */
export function hitungMenitBaca(jumlahKata: number): number {
  return Math.max(1, Math.round(jumlahKata / KATA_PER_MENIT));
}

/** Label siap tampil: `6 menit baca`. */
export function labelWaktuBaca(jumlahKata: number): string {
  return `${hitungMenitBaca(jumlahKata)} menit baca`;
}

/** Potong teks pada batas kata tanpa memotong kata. */
export function potongKata(teks: string, maks: number): string {
  if (teks.length <= maks) return teks;
  const potong = teks.slice(0, maks);
  const spasi = potong.lastIndexOf(' ');
  return `${(spasi > 0 ? potong.slice(0, spasi) : potong).trimEnd()}…`;
}
