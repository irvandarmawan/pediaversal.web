# 02 — Arsitektur

Dokumen ini menjelaskan struktur folder, rute, skema konten, dan cara situs disajikan.
Kalau menambah halaman atau field baru, **update dokumen ini lebih dulu**.

---

## 1. Stack

| Pilihan | Versi | Alasan |
| :--- | :--- | :--- |
| **Astro** | `^5.7.10` | Output statis, nol JS default, HTML ditulis sendiri |
| **@astrojs/mdx** | `^4.2.5` | Artikel boleh memuat komponen (tabel, catatan, blok koreksi) |
| **@astrojs/sitemap** | `^3.3.0` | `sitemap-index.xml` otomatis |
| **@astrojs/rss** | `^4.0.11` | Feed `/rss.xml` dari Content Collections |
| **@fontsource/inter** | `^5.2.5` | Font self-host lewat npm, tanpa CDN |
| **@fontsource/jetbrains-mono** | `^5.2.5` | Idem, untuk kode & metadata |
| **pagefind** | `^1.3.0` | Pencarian statis, indeks dibuat setelah `astro build` |
| **Cloudflare Workers Static Assets** | `wrangler` | Hosting statis, tanpa origin, tanpa server |

Semua versi di atas kompatibel: `@astrojs/mdx@4` dan `@astrojs/rss@4` mensyaratkan `astro@^5`,
dan `pagefind` hanya dipakai sebagai CLI pascabuild (tanpa peer dependency).

Nol framework UI (React/Vue/Svelte). Nol Tailwind. CSS ditulis tangan dengan custom properties.

## 2. Struktur direktori

```text
pediaversal.web/
├─ docs/                          ← sumber kebenaran (dokumen ini)
├─ public/                        ← aset statis, disajikan apa adanya
│  ├─ robots.txt
│  ├─ favicon.svg                 [BELUM FINAL]
│  └─ og-default.jpg              [BELUM FINAL] (belum ada — Base.astro memakai jalur ini)
├─ src/
│  ├─ config/
│  │  ├─ site.ts                  ← nama, URL, deskripsi, sosial, penulis default
│  │  └─ rubrik.ts                ← DAFTAR RUBRIK [BELUM FINAL] — satu-satunya daftar
│  ├─ content.config.ts           ← skema Content Collections (Zod)
│  ├─ content/
│  │  └─ artikel/
│  │     └─ YYYY-MM-DD-slug.mdx   ← naskah artikel (id = nama file tanpa ekstensi)
│  ├─ layouts/
│  │  └─ Base.astro               ← <head>, nav, footer, JSON-LD global, slot
│  ├─ components/
│  │  ├─ Header.astro
│  │  ├─ Footer.astro
│  │  ├─ KartuArtikel.astro
│  │  ├─ DaftarArtikel.astro
│  │  ├─ PenandaRubrik.astro
│  │  ├─ WaktuBaca.astro
│  │  ├─ DaftarIsi.astro          ← daftar isi otomatis dari `headings`
│  │  ├─ Pencarian.astro          ← memuat UI Pagefind
│  │  └─ JsonLd.astro             ← penyuntik JSON-LD
│  ├─ lib/
│  │  ├─ artikel.ts               ← query collection: urut, filter draf, grup rubrik/tag
│  │  ├─ url.ts                   ← kanonik absolut, trailing slash
│  │  ├─ tanggal.ts               ← format tanggal Indonesia
│  │  └─ teks.ts                  ← hitung kata & waktu baca
│  ├─ styles/
│  │  ├─ tokens.css               ← SATU-SATUNYA sumber warna, font, spasi
│  │  └─ global.css               ← reset, tipografi dasar, prose artikel
│  ├─ pages/
│  │  ├─ index.astro              → /
│  │  ├─ artikel/
│  │  │  ├─ index.astro           → /artikel/
│  │  │  └─ [...slug].astro       → /artikel/[slug]/
│  │  ├─ rubrik/
│  │  │  ├─ index.astro           → /rubrik/
│  │  │  └─ [rubrik].astro        → /rubrik/[rubrik]/
│  │  ├─ tag/
│  │  │  └─ [tag].astro           → /tag/[tag]/
│  │  ├─ cari/index.astro         → /cari/
│  │  ├─ tentang/index.astro      → /tentang/
│  │  ├─ 404.astro                → /404/
│  │  ├─ rss.xml.ts               → /rss.xml
│  │  ├─ llms.txt.ts              → /llms.txt
│  │  └─ llms-full.txt.ts         → /llms-full.txt
│  └─ env.d.ts
├─ astro.config.mjs
├─ tsconfig.json
├─ wrangler.jsonc
├─ package.json
├─ AGENTS.md
└─ README.md
```

Aturan: **`src/config/rubrik.ts` adalah satu-satunya daftar rubrik.** Navigasi, halaman rubrik,
filter, RSS, dan JSON-LD semuanya membaca dari situ. Menambah rubrik = mengedit satu file (+ enum
`rubrik` di skema).

## 3. Rute

| URL produksi | File | Isi | Indeks? |
| :--- | :--- | :--- | :-: |
| `/` | `index.astro` | Artikel terbaru, pintasan rubrik, ringkasan siapa Pediaversal | ✅ |
| `/artikel/` | `artikel/index.astro` | Arsip semua artikel, terbaru dulu, berpaginasi bila > 20 | ✅ |
| `/artikel/[slug]/` | `artikel/[...slug].astro` | Halaman artikel: judul, meta, isi, sumber, koreksi | ✅ |
| `/rubrik/` | `rubrik/index.astro` | Daftar empat rubrik + jumlah artikel | ✅ |
| `/rubrik/[rubrik]/` | `rubrik/[rubrik].astro` | Arsip per rubrik; rubrik kosong tetap dirender | ✅ |
| `/tag/[tag]/` | `tag/[tag].astro` | Arsip per tag (slug lowercase, `-` sebagai pemisah) | ✅ |
| `/cari/` | `cari/index.astro` | Kotak pencarian Pagefind, nol hasil ditangani rapi | ❌ (noindex) |
| `/tentang/` | `tentang/index.astro` | Tentang Pediaversal, aturan editorial, catatan BSNG. `[BELUM FINAL]` | ✅ |
| `/llms.txt` | `llms.txt.ts` | Ringkasan situs + indeks artikel untuk LLM (teks) | ✅ |
| `/llms-full.txt` | `llms-full.txt.ts` | Seluruh artikel versi teks polos untuk LLM | ✅ |
| `/rss.xml` | `rss.xml.ts` | Feed RSS 2.0, 20 artikel terbaru | ✅ |
| `/sitemap-index.xml` | — | Dibuat `@astrojs/sitemap` saat build | ✅ |
| `/404/` | `404.astro` | Halaman tidak ditemukan | ❌ |

Prinsip URL:

- **Trailing slash selalu** (`trailingSlash: 'always'`), `build.format: 'directory'`.
- Slug artikel = tanggal + slug deskriptif, tanpa ID acak: `/artikel/2026-12-01-astro-content-collections/`.
- Tag dan rubrik slug `lowercase`, `[a-z0-9-]`, tanpa diakritik.
- Halaman dinamis memakai `getStaticPaths()`; tidak ada SSR.
- `/cari/` sengaja tidak masuk sitemap dan ditandai `noindex` (halaman fungsional).
  `/pagefind/` dilarang di `robots.txt`.

## 4. Alur build

```text
npm run dev      → astro dev (port 4321). Pagefind belum ada di dev;
                   UI pencarian menampilkan pesan "indeks dibangun saat build".
npm run build    → astro build  → dist/ (HTML, CSS, RSS, sitemap, llms*.txt)
                 → npx pagefind --site dist → dist/pagefind/ (indeks pencarian)
npm run preview  → astro preview, menyajikan dist/ termasuk Pagefind
npm run deploy   → wrangler deploy (unggah dist/ ke Worker Static Assets)
```

Urutan ini penting: Pagefind **membaca `dist/` hasil build**, jadi harus dijalankan sesudah
`astro build`, dan Pagefind menghasilkan aset ke `dist/pagefind/` yang ikut terunggah.

## 5. Skema Content Collections

Lokasi: `src/content.config.ts`. Collection `artikel`, format `mdx`, folder `src/content/artikel/`.

```ts
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const artikel = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/artikel' }),
  schema: ({ image }) =>
    z.object({
      judul: z.string().max(70),          // dipakai sebagai <title>
      deskripsi: z.string().min(50).max(160), // meta description & Ringkasan
      tanggalTerbit: z.coerce.date(),
      tanggalPerbarui: z.coerce.date().optional(),
      catatanPerubahan: z.string().optional(),
      rubrik: z.enum(['berita', 'tutorial', 'catatan', 'ulasan']), // [BELUM FINAL]
      tag: z.array(z.string().regex(/^[a-z0-9-]+$/)).min(1).max(5),
      penulis: z.string().default('Pediaversal'),
      sampul: image().optional(),         // cukup nama file di folder artikel
      sampulAlt: z.string().optional(),   // wajib bila sampul diisi
      sumber: z.array(z.object({ tautan: z.url(), label: z.string() })).default([]),
      catatanKoreksi: z.string().optional(),
      bantuanAI: z.boolean().default(false),
      bahasBsng: z.boolean().default(false), // true → halaman artikel otomatis menutup dengan "Pediaversal menaungi BSNG."
      draf: z.boolean().default(false),
      unggulan: z.boolean().default(false),  // untuk slot "Pilihan redaksi" di beranda
    }).refine((d) => !d.sampul || !!d.sampulAlt, {
      message: 'sampulAlt wajib bila sampul diisi',
    }),
});

export const collections = { artikel };
```

Catatan implementasi:

- `rubrik` membaca `SLUG_RUBRIK` dari `src/config/rubrik.ts`, sehingga enum tetap di skema tetapi
  daftar nilainya **hanya** ada di satu tempat. Menambah rubrik = edit `rubrik.ts` + tipe `SlugRubrik`.
- `astro:content` membungkus Zod v3. Pakai API v3 (`z.string().url()`), bukan API v4 (`z.url()`).

Konsekuensi yang disengaja:

- `rubrik` adalah enum: salah tulis nama rubrik = **build gagal**, bukan artikel hilang diam-diam.
- `deskripsi` dibatasi 160 karakter agar meta description tidak terpotong mesin pencari.
- `deskripsi` minimal 50 karakter agar tidak ada kartu artikel tanpa konteks.
- Artikel `draf: true` **tidak** dibangun, tidak masuk sitemap/RSS, dan tidak bisa diakses.
- `sumber` wajib diisi untuk rubrik `berita` — ditegakkan di `getStaticPaths()` lewat
  `pastikanSumber()` (tanpa sumber → build error), sesuai `docs/01-brand-dan-editorial.md` §4.1.
- `draf: true` disaring **selalu** di `src/lib/artikel.ts` (bukan hanya saat production), sehingga
  dev, build, sitemap, RSS, dan llms.txt melihat daftar yang sama.

### Menampilkan MDX di halaman

Astro 5 merender entri lewat fungsi `render()` dari `astro:content`:

```astro
import { render } from 'astro:content';
const { Content, headings } = await render(entri); // headings → DaftarIsi.astro
```

### Contoh frontmatter

```mdx
---
judul: Cara Memasang Astro Content Collections di Proyek Baru
deskripsi: Langkah dari nol sampai artikel pertama tampil, dengan skema Zod yang menolak data kosong.
tanggalTerbit: 2026-12-01
tanggalPerbarui: 2026-12-03
catatanPerubahan: Menambah bagian penanganan gambar sampul.
rubrik: tutorial
tag: [astro, content-collections, zod]
penulis: Pediaversal
sampul: astro-content-collections.png
sampulAlt: Tangkapan layar editor menampilkan skema koleksi artikel.
sumber:
  - tautan: https://docs.astro.build/en/guides/content-collections/
    label: Astro Docs — Content Collections
bantuanAI: false
---

Isi artikel…
```

### Helper: `src/lib/artikel.ts`

Semua query collection lewat sini agar konsisten:

```ts
// daftarArtikel()        → urut tanggalTerbit desc, tanpa draf
// artikelTerbaru(n)      → untuk beranda & RSS
// artikelUnggulan()      → slot "Pilihan redaksi" (field `unggulan`, fallback terbaru)
// perRubrik(slug)        → untuk /rubrik/[rubrik]/
// perTag(tag)            → untuk /tag/[tag]/
// semuaTag()             → { tag, jumlah } untuk /tag/
// semuaRubrik()          → gabungan src/config/rubrik.ts + jumlah artikel
// artikelTerkait(a, n)   → skor tag + rubrik untuk blok "Terkait"
// statistikArtikel(a)    → { jumlahKata, menitBaca }
// pastikanSumber(a)      → penjaga editorial berita (dipanggil getStaticPaths)
```

## 6. Arsitektur Cloudflare Workers Static Assets

Situs disajikan sebagai **Worker** (bukan Cloudflare Pages), dengan **Static Assets**:

```text
Browser ──► Cloudflare edge ──► Workers Static Assets ──► dist/ (immutable per deploy)
                                     │
                                     └─ tidak ada fungsi Worker, tidak ada origin
```

Konfigurasi (`wrangler.jsonc`):

| Field | Nilai | Efek |
| :--- | :--- | :--- |
| `name` | `pediaversal-web` | Nama Worker |
| `compatibility_date` | `2026-11-11` | Tanggal kompatibilitas runtime |
| `assets.directory` | `./dist` | Folder hasil build yang diunggah |
| `assets.html_handling` | `auto-trailing-slash` | `/artikel` → `/artikel/`; `/artikel/` melayani `artikel/index.html` |
| `assets.not_found_handling` | `404-page` | Permintaan tak cocok → `dist/404.html`, status 404 |

Catatan:

- **Tidak ada `main`** — Worker tidak menjalankan kode. Semua permintaan dilayani aset statis.
- `html_handling: auto-trailing-slash` harus sejalan dengan `trailingSlash: 'always'` Astro,
  supaya canonical di HTML dan URL yang disajikan identik (tidak ada duplikat konten).
- Aset di `/_astro/` dan `/pagefind/` di-cache immutable (hash di nama file); HTML di-cache pendek.
  Header cache diatur lewat `public/_headers` bila nanti dibutuhkan.
- Deployment: `npm run build` → `npx wrangler deploy`. Cloudflare Git integration boleh dipakai,
  tetapi build command tetap `npm run build` agar Pagefind ikut jalan.
- Domain: `www.pediaversal.my.id` sebagai kanonik; `pediaversal.my.id` (apex) diarahkan 301 ke `www`
  lewat Cloudflare Redirect Rule atau `public/_redirects`.
- Preview lokal produksi: `npx wrangler dev` (menyajikan `./dist` dengan aturan aset yang sama).

## 7. Yang belum dibangun (fase lanjutan)

Dirujuk dari `docs/05-rencana-kerja.md`, **bukan** bagian fase 1:

- CMS visual (Keystatic / Pages CMS) — fase 3.
- Gambar OG dinamis per artikel — fase 3.
- Komentar — fase 3.
- IndexNow & Deploy Hook Cloudflare — fase 4.
