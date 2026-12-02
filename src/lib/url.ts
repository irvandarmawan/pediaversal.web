// Helper URL kanonik & slug.
// Sumber kebenaran: docs/04-seo-dan-ai.md §2, docs/02-arsitektur.md §3.

import { SITE } from '../config/site';

/**
 * URL kanonik absolut dari sebuah pathname.
 * Basis `Astro.site` bila tersedia (dari astro.config.mjs), fallback ke `SITE.url`.
 * Selalu garis miring akhir untuk halaman; file (.xml, .txt, .jpg) dibiarkan apa adanya.
 */
export function urlKanonik(pathname: string, siteUrl?: URL | string): string {
  const basis = String(siteUrl ?? SITE.url).replace(/\/+$/, '');
  const path = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${basis}${denganGarisMiring(path)}`;
}

/** Pastikan path internal berakhir dengan `/` (kecuali file ber-ekstensi). */
export function denganGarisMiring(path: string): string {
  if (path === '/') return '/';
  if (/\.[a-z0-9]+$/i.test(path)) return path; // /rss.xml, /llms.txt, /og.jpg
  return path.endsWith('/') ? path : `${path}/`;
}

/** `/artikel/slug/` dari id koleksi (`2026-12-01-slug`). */
export function urlArtikel(id: string): string {
  return `/artikel/${id}/`;
}

/** `/rubrik/berita/` dari slug rubrik. */
export function urlRubrik(slug: string): string {
  return `/rubrik/${slug}/`;
}

/** `/tag/astro/` dari slug tag. */
export function urlTag(tag: string): string {
  return `/tag/${tag}/`;
}

/** Slug tag/rubrik: lowercase, `[a-z0-9-]`, tanpa diakritik. */
export function slugkan(teks: string): string {
  return teks
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Buang segmen tanggal `YYYY-MM-DD-` dari id artikel untuk label bila dibutuhkan. */
export function tanpaTanggal(id: string): string {
  return id.replace(/^\d{4}-\d{2}-\d{2}-/, '');
}
