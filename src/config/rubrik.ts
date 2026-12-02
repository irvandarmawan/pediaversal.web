// DAFTAR RUBRIK — SATU-SATUNYA tempat daftar rubrik ditulis. `[BELUM FINAL]`
//
// Navigasi, halaman rubrik, filter beranda, RSS, dan JSON-LD membaca dari sini.
// Aturan (AGENTS.md, docs/02-arsitektur.md §2): jangan menulis ulang daftar rubrik di file lain.
//
// Mengganti rubrik = edit file ini + enum `rubrik` di src/content.config.ts.
// Jumlah maksimal empat; nama boleh diganti selama konsepnya tetap satu dari empat ini
// (berita / cara / konsep / uji) — docs/01-brand-dan-editorial.md §2.
//
// Setiap entri ditandai `final: false` selama belum disetujui user. `final: true` boleh ditulis
// pada entri yang sudah diputuskan (masing-masing), bukan pada seluruh daftar sekaligus.

export type SlugRubrik = 'berita' | 'tutorial' | 'catatan' | 'ulasan';

export interface Rubrik {
  /** Slug URL: lowercase, `[a-z0-9-]`, tanpa diakritik. */
  slug: SlugRubrik;
  /** Label tampil. */
  label: string;
  /** Deskripsi satu baris — dipakai di /rubrik/ dan llms.txt. */
  deskripsi: string;
  /** Panjang naskah yang dianjurkan (panduan editorial, bukan validasi). */
  panjang: string;
  /** false = masih usulan `[BELUM FINAL]`. */
  final: boolean;
}

export const RUBRIK = [
  {
    slug: 'berita',
    label: 'Berita',
    deskripsi: 'Peristiwa, rilis, dan kebijakan terverifikasi; 5W1H di dua paragraf pertama.',
    panjang: '300–700 kata',
    final: false,
  },
  {
    slug: 'tutorial',
    label: 'Tutorial',
    deskripsi: 'Cara menyelesaikan satu tugas, dari prasyarat sampai hasil akhir.',
    panjang: '700–2.000 kata',
    final: false,
  },
  {
    slug: 'catatan',
    label: 'Catatan',
    deskripsi: 'Penjelasan konsep, perbandingan, dan konteks di balik berita.',
    panjang: '600–1.200 kata',
    final: false,
  },
  {
    slug: 'ulasan',
    label: 'Ulasan',
    deskripsi: 'Satu alat atau produk diuji; metode dan batasan pengujian ditulis terbuka.',
    panjang: '800–1.500 kata',
    final: false,
  },
] as const satisfies readonly Rubrik[];

/**
 * Daftar slug rubrik untuk enum skema Zod di src/content.config.ts.
 * Tipe `[SlugRubrik, ...SlugRubrik[]]` (tuple tidak kosong) karena `z.enum` menuntut minimal
 * satu nilai, dan daftar rubrik tidak boleh kosong.
 */
export const SLUG_RUBRIK: [SlugRubrik, ...SlugRubrik[]] = [
  'berita',
  'tutorial',
  'catatan',
  'ulasan',
];

/** Cari rubrik berdasarkan slug. */
export function cariRubrik(slug: string): Rubrik | undefined {
  return RUBRIK.find((r) => r.slug === slug);
}

/** Label rubrik dari slug; fallback ke slug bila tidak dikenal. */
export function labelRubrik(slug: string): string {
  return cariRubrik(slug)?.label ?? slug;
}

/** Apakah rubrik ini masih usulan `[BELUM FINAL]`. */
export function rubrikBelumFinal(slug: string): boolean {
  return !(cariRubrik(slug)?.final ?? false);
}
