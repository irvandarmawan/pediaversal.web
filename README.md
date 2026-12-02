# Pediaversal

Blog berita, tutorial, catatan, dan ulasan berbahasa Indonesia.
Ringkas, faktual, sumber wajib, tanpa clickbait.

- Produksi: `https://www.pediaversal.my.id`
- Repo: `pediaversal.web`
- Stack: Astro 5 + MDX + Content Collections + Sitemap + RSS + Pagefind + Cloudflare Workers Static Assets

> **Status: fase 1 (pondasi).** Dokumentasi, konfigurasi, skema, rute, dan lima artikel contoh
> (tutorial, berita, catatan, ulasan, satu draf uji skema). Isi artikel contoh bukan konten final.
> Semua keputusan konten bertanda `[BELUM FINAL]` di `docs/` dan dalam kode.

## Menjalankan

Butuh Node.js 20+ (disarankan 22) dan npm.

```bash
npm install          # pasang dependency
npm run dev          # http://localhost:4321  (Pagefind belum aktif di mode dev)
```

Membangun dan memeriksa hasil produksi:

```bash
npm run build        # astro build → pagefind --site dist
npm run preview      # http://localhost:4321 menyajikan dist/
npm run check        # astro check (TypeScript)
```

Deploy ke Cloudflare Worker:

```bash
npm run build
npx wrangler deploy  # Worker "pediaversal-web", aset dari ./dist
npx wrangler dev     # uji aturan aset Cloudflare secara lokal
```

Pencarian (`/cari/`) hanya berfungsi setelah `npm run build`, karena indeks Pagefind dibuat
dari `dist/`.

## Struktur folder

```text
pediaversal.web/
├─ docs/                          ← sumber kebenaran (baca ini dulu)
│  ├─ 00-brief.md                 tujuan, alasan Astro vs WordPress, daftar [BELUM FINAL]
│  ├─ 01-brand-dan-editorial.md   identitas, rubrik, aturan editorial, pemisahan dari BSNG.
│  ├─ 02-arsitektur.md            struktur direktori, rute, skema, Cloudflare
│  ├─ 03-desain.md                sistem desain: 0px, hairline, token warna, tipografi
│  ├─ 04-seo-dan-ai.md            canonical, JSON-LD, llms.txt, robots, GEO
│  └─ 05-rencana-kerja.md         roadmap fase 1–4
├─ public/                        ← aset statis
│  ├─ robots.txt                  bot search + AI + sitemap
│  └─ favicon.svg                 sementara [BELUM FINAL]
├─ src/
│  ├─ config/                     site.ts, rubrik.ts
│  ├─ content.config.ts           skema Zod collection `artikel`
│  ├─ content/artikel/            naskah .mdx (YYYY-MM-DD-slug.mdx)
│  ├─ layouts/                    Base.astro
│  ├─ components/                 Header, Footer, KartuArtikel, DaftarArtikel, DaftarIsi,
│  │                              PenandaRubrik, WaktuBaca, JsonLd, Pencarian
│  ├─ lib/                        helper artikel, url, tanggal, teks
│  ├─ styles/                     tokens.css, global.css
│  └─ pages/                      rute: /, /artikel/, /rubrik/, /tag/, /cari/, /tentang/,
│                                 /rss.xml, /llms.txt, /llms-full.txt, /404/
├─ astro.config.mjs               site, trailingSlash, compressHTML, build.format, mdx, sitemap
├─ tsconfig.json                  extends astro/tsconfigs/strict
├─ wrangler.jsonc                 Worker Static Assets (pediaversal-web)
├─ AGENTS.md                      instruksi untuk agen coding
└─ package.json
```

## Menulis artikel

1. Buat file `src/content/artikel/YYYY-MM-DD-slug.mdx`.
2. Isi frontmatter sesuai `docs/02-arsitektur.md` §5 (`judul`, `deskripsi`, `tanggalTerbit`,
   `rubrik`, `tag`, `sumber`, …).
3. Ikuti aturan editorial di `docs/01-brand-dan-editorial.md` §4 — sumber wajib.
4. Artikel uji coba: set `draf: true` supaya tidak ikut build.

## Dokumen

| File | Isi |
| :--- | :--- |
| `docs/00-brief.md` | kenapa proyek ini ada, alasan stack, item `[BELUM FINAL]` |
| `docs/01-brand-dan-editorial.md` | identitas, rubrik, nada, aturan editorial |
| `docs/02-arsitektur.md` | folder, rute, skema konten, arsitektur Cloudflare |
| `docs/03-desain.md` | token, tipografi, grid, komponen |
| `docs/04-seo-dan-ai.md` | SEO + GEO, JSON-LD, llms.txt, robots |
| `docs/05-rencana-kerja.md` | roadmap fase 1–4 |
| `AGENTS.md` | aturan untuk agen coding |

## Lisensi & hubungan brand

Pediaversal menaungi **BSNG.** (`https://bsng.pediaversal.my.id`). Visual Pediaversal sengaja
berbeda dari BSNG. — terang, bukan gelap, aksen biru, bukan merah.
