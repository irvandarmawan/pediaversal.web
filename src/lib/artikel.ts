// Query collection `artikel` — SATU pintu untuk semua halaman, RSS, sitemap, llms.txt.
// Sumber kebenaran: docs/02-arsitektur.md §5 ("Helper: src/lib/artikel.ts").
//
// Aturan yang ditegakkan di sini:
// - `draf: true` tidak pernah keluar dari modul ini, apa pun mode build-nya.
//   (Lihat `hanyaTerbit` — draf disaring selalu, bukan hanya di production.)
// - Urutan selalu tanggalTerbit terbaru dulu; seri dipecah id menurun agar build deterministik.
// - Rubrik yang kosong tetap dikembalikan oleh `semuaRubrik()` supaya /rubrik/ tidak 404.
import { getCollection, type CollectionEntry } from 'astro:content';
import { RUBRIK, labelRubrik, type Rubrik } from '../config/rubrik.ts';
import { hitungKata, hitungMenitBaca } from './teks';

export type Artikel = CollectionEntry<'artikel'>;

/** Hanya artikel terbit. Draf tidak bocor ke build, sitemap, RSS, maupun llms.txt. */
function hanyaTerbit(entri: Artikel[]): Artikel[] {
  return entri.filter((a) => a.data.draf !== true);
}

function urutTerbaru(entri: Artikel[]): Artikel[] {
  return [...entri].sort((a, b) => {
    const selisih = b.data.tanggalTerbit.getTime() - b.data.tanggalTerbit.getTime();
    return selisih !== 0 ? selisih : b.id.localeCompare(a.id);
  });
}

/** Semua artikel terbit, terbaru dulu. */
export async function daftarArtikel(): Promise<Artikel[]> {
  const semua = (await getCollection('artikel')) as Artikel[];
  return urutTerbaru(hanyaTerbit(semua));
}

/** `n` artikel terbaru — untuk beranda & RSS. */
export async function artikelTerbaru(n = 10): Promise<Artikel[]> {
  const semua = await daftarArtikel();
  return semua.slice(0, n);
}

/** Artikel unggulan; bila belum ada yang ditandai, pakai satu artikel terbaru. */
export async function artikelUnggulan(): Promise<Artikel | undefined> {
  const semua = await daftarArtikel();
  return semua.find((a) => a.data.unggulan) ?? semua[0];
}

/** Artikel per rubrik, terbaru dulu. Rubrik kosong → array kosong (bukan error). */
export async function perRubrik(slug: string): Promise<Artikel[]> {
  const semua = await daftarArtikel();
  return semua.filter((a) => a.data.rubrik === slug);
}

/** Artikel per tag (slug lowercase). */
export async function perTag(tag: string): Promise<Artikel[]> {
  const semua = await daftarArtikel();
  return semua.filter((a) => a.data.tag.includes(tag));
}

export interface TagHitung {
  tag: string;
  jumlah: number;
}

/** Semua tag dengan jumlah artikel, urut abjad. */
export async function semuaTag(): Promise<TagHitung[]> {
  const semua = await daftarArtikel();
  const hitung = new Map<string, number>();
  for (const a of semua) {
    for (const t of a.data.tag) hitung.set(t, (hitung.get(t) ?? 0) + 1);
  }
  return [...hitung.entries()]
    .map(([tag, jumlah]) => ({ tag, jumlah }))
    .sort((a, b) => a.tag.localeCompare(b.tag));
}

export interface RubrikHitung extends Rubrik {
  jumlah: number;
}

/** Gabungan `src/config/rubrik.ts` + jumlah artikel. Semua rubrik selalu ikut. */
export async function semuaRubrik(): Promise<RubrikHitung[]> {
  const semua = await daftarArtikel();
  return RUBRIK.map((r) => ({
    ...r,
    jumlah: semua.filter((a) => a.data.rubrik === r.slug).length,
  }));
}

/** Hitung kata & menit baca dari body artikel (tanpa sintaks markdown). */
export function statistikArtikel(artikel: Artikel): { jumlahKata: number; menitBaca: number } {
  const jumlahKata = hitungKata(artikel.body ?? '');
  return { jumlahKata, menitBaca: hitungMenitBaca(jumlahKata) };
}

/**
 * Artikel terkait: utamakan rubrik sama, lalu tag yang sama; buang artikel itu sendiri.
 * Skor = 3 per tag yang beririsan + 2 bila rubrik sama.
 */
export async function artikelTerkait(artikel: Artikel, batas = 3): Promise<Artikel[]> {
  const semua = await daftarArtikel();
  const tagSendiri = new Set(artikel.data.tag);
  return semua
    .filter((a) => a.id !== artikel.id)
    .map((a) => {
      let skor = a.data.rubrik === artikel.data.rubrik ? 2 : 0;
      for (const t of a.data.tag) if (tagSendiri.has(t)) skor += 3;
      return { a, skor };
    })
    .filter(({ skor }) => skor > 0)
    .sort((x, y) => (y.skor !== x.skor ? y.skor - x.skor : y.a.data.tanggalTerbit.getTime() - x.a.data.tanggalTerbit.getTime()))
    .slice(0, batas)
    .map(({ a }) => a);
}

/** Label rubrik artikel (dibaca dari src/config/rubrik.ts). */
export function rubrikArtikel(artikel: Artikel): string {
  return labelRubrik(artikel.data.rubrik);
}

/**
 * Penjaga editorial (docs/02-arsitektur.md §5): rubrik `berita` wajib punya sumber.
 * Dipanggil dari `getStaticPaths()` halaman artikel → tanpa sumber = build gagal.
 */
export function pastikanSumber(artikel: Artikel): void {
  if (artikel.data.rubrik === 'berita' && artikel.data.sumber.length === 0) {
    throw new Error(
      `[editorial] Artikel berita "${artikel.id}" tidak punya field \`sumber\`. ` +
        'Angka tanpa sumber tidak terbit — docs/01-brand-dan-editorial.md §4.1.',
    );
  }
}
