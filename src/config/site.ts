// Identitas situs Pediaversal — satu sumber untuk nama, URL kanonik, deskripsi, sosial,
// dan penulis default. Kanonik, OpenGraph, JSON-LD, RSS, dan llms.txt membaca dari sini.
// Sumber kebenaran: docs/01-brand-dan-editorial.md §1, docs/02-arsitektur.md §2.
//
// Catatan: beberapa nilai di bawah bertanda `[BELUM FINAL]` (placeholder user, docs/00-brief.md §7).

export const SITE = {
  /** Nama brand. Satu kata, kapital hanya di awal — bukan "PediaVersal". */
  nama: 'Pediaversal',

  /** Nama alternatif untuk JSON-LD `alternateName` & hasil pencarian. */
  namaAlternatif: 'Pediaversal',

  /** Deskripsi default (50–160 karakter) untuk beranda & JSON-LD `WebSite`. */
  deskripsi: 'Blog berita, tutorial, catatan, dan ulasan berbahasa Indonesia. Ringkas, faktual, sumber wajib, tanpa clickbait.',

  /** Basis kanonik: selalu https, selalu www, selalu garis miring akhir. */
  url: 'https://www.pediaversal.my.id',

  /** Bahasa konten. */
  bahasa: 'id-ID',
  /** Atribut `lang` pada <html>. */
  localeHtml: 'id',

  /** Zona waktu redaksi untuk tanggal di metadata artikel. */
  zonaWaktu: '+07:00',

  /**
   * Identitas penulis default `[BELUM FINAL]` — docs/00-brief.md §7 butir 7.
   * Redaksi "Pediaversal" sampai user memutuskan identitas penulis.
   */
  penulisDefault: 'Pediaversal',

  /** Sosial & kanal resmi. Kosongkan bila belum ada. `[BELUM FINAL]` */
  sosial: {
    rss: '/rss.xml',
  },

  /** Brand yang dinaungi Pediaversal. Posisi subdomain tetap — docs/00-brief.md §7 butir 8. */
  bsng: {
    nama: 'BSNG.',
    url: 'https://bsng.pediaversal.my.id',
  },

  /** Gambar OG default `[BELUM FINAL]` — docs/00-brief.md §7 butir 4. */
  ogGambar: '/og-default.jpg',
  ogGambarAlt: 'Pediaversal — blog berita, tutorial, catatan, dan ulasan berbahasa Indonesia.',

  /** Favicon `[BELUM FINAL]` — docs/00-brief.md §7 butir 4. */
  favicon: '/favicon.svg',

  /** Halaman fungsional yang tidak boleh diindeks (docs/02-arsitektur.md §3). */
  halamanNoindex: ['/cari/'],

  /** Kalimat penutup wajib untuk artikel yang membahas BSNG. — docs/01 §5. */
  catatanBsng: 'Pediaversal menaungi BSNG.',
} as const;

/** URL absolut dari sebuah path di dalam situs. Selalu berakhir dengan `/` bila bukan file. */
export function urlAbsolut(path: string): string {
  const dasar = SITE.url.replace(/\/+$/, '');
  if (/^\//.test(path)) return `${dasar}${path}`;
  return `${dasar}/${path}`;
}

export type Site = typeof SITE;
