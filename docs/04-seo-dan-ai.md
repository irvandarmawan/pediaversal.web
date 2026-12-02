# 04 — SEO & AI Search (GEO)

Pediaversal menulis untuk manusia, tetapi harus **dapat dipahami mesin** — mesin pencari klasik
dan asisten AI (ChatGPT, Claude, Perplexity, Google AI) yang kini menjawab langsung di halaman hasil.

Strategi ini bernama **GEO** (*Generative Engine Optimization*) dan berdiri di atas fondasi SEO
konvensional: HTML semantik, URL bersih, metadata lengkap, konten bersumber.

---

## 1. Prinsip

1. **Satu URL, satu konten.** Canonical absolut, trailing slash konsisten, tanpa parameter duplikat.
2. **Semantik dulu, hiasan belakangan.** Struktur HTML memberi arti; JSON-LD memperjelas.
3. **Terbuka untuk crawler AI.** `/llms.txt` dan `robots.txt` mengizinkan, bukan menghalangi.
4. **Fakta yang bisa dikutip.** Tanggal, sumber, dan nama penulis tampil sebagai teks, bukan gambar.
5. **Konsistensi.** Nama, deskripsi, dan URL sama di semua permukaan (HTML, JSON-LD, RSS, llms.txt).

## 2. Canonical & URL

- Basis: `https://www.pediaversal.my.id` — selalu `www`, selalu `https`, selalu garis miring akhir.
- Setiap halaman menulis `<link rel="canonical" href="…">` **absolut**, dari `Astro.url` +
  `Astro.site`, bukan dari string manual.
- `astro.config.mjs`: `trailingSlash: 'always'`, `build: { format: 'directory' }`.
- `wrangler.jsonc`: `html_handling: "auto-trailing-slash"` → `/artikel` dialihkan ke `/artikel/`,
  sehingga tidak ada dua versi URL yang diindeks.
- Apex `pediaversal.my.id` → 301 ke `www.pediaversal.my.id` (Cloudflare Redirect Rule).
- Halaman fungsi (`/cari/`) diberi `<meta name="robots" content="noindex, follow">`; `/pagefind/`
  dilarang di `robots.txt`.

```astro
---
import { SITE } from '../config/site';
const kanonik = new URL(Astro.url.pathname, SITE.url).href; // https://www.pediaversal.my.id/...
---
<link rel="canonical" href={kanonik} />
```

## 3. Semantic HTML

Kerangka halaman artikel:

```html
<body>
  <a href="#isi" class="lewati">Lewati ke isi</a>
  <header>…nav utama…</header>
  <main id="isi">
    <article>
      <header>
        <p class="kicker">TUTORIAL · 1 DES 2026</p>
        <h1>Judul artikel</h1>
        <p class="lead">Deskripsi 1–2 kalimat.</p>
      </header>
      <p>…paragraf pembuka…</p>
      <h2>Bagian</h2>
      <h3>Subbagian</h3>
      <figure><img … /><figcaption>…</figcaption></figure>
      <blockquote><p>Kutipan</p><cite>— <a href="…">Sumber</a></cite></blockquote>
      <section aria-labelledby="sumber"><h2 id="sumber">Sumber</h2><ul>…</ul></section>
      <section aria-labelledby="koreksi">…</section>
    </article>
  </main>
  <footer>…</footer>
</body>
```

Aturan:

- Satu `<h1>` per halaman; heading berurutan (`h1 → h2 → h3`), tanpa lompat level.
- `<time datetime="2026-12-01">1 Desember 2026</time>` untuk semua tanggal.
- `<address>` atau elemen khusus penulis, bukan teks bebas.
- Tautan sumber pakai `<a href>` biasa; `rel="nofollow"` **hanya** untuk tautan komersial/afiliasi.
- Tabel untuk data tabular (`<table>` + `<caption>`), bukan `<div>`.
- Navigasi `<nav>`, daftar `<ul>`, tidak ada `<div>` untuk struktur semantik.

## 4. Metadata `<head>` (setiap halaman)

```html
<title>Judul artikel — Pediaversal</title>            <!-- ≤ 60 karakter utk judul -->
<meta name="description" content="…" />               <!-- 50–160 karakter -->
<link rel="canonical" href="https://www.pediaversal.my.id/artikel/…/" />
<meta name="robots" content="index, follow, max-image-preview:large" />

<!-- OpenGraph -->
<meta property="og:type" content="article" />
<meta property="og:site_name" content="Pediaversal" />
<meta property="og:locale" content="id_ID" />
<meta property="og:title" content="…" />
<meta property="og:description" content="…" />
<meta property="og:url" content="https://www.pediaversal.my.id/artikel/…/" />
<meta property="og:image" content="https://www.pediaversal.my.id/og/…jpg" />
<meta property="og:image:alt" content="…" />
<meta property="article:published_time" content="2026-12-01T00:00:00+07:00" />
<meta property="article:modified_time" content="2026-12-03T00:00:00+07:00" />

<!-- Twitter -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="…" />
<meta name="twitter:description" content="…" />
<meta name="twitter:image" content="…" />
```

Gambar OG default: `/og-default.jpg` `[BELUM FINAL]`. Artikel tanpa sampul memakai default.
Gambar OG dinamis per artikel masuk fase 3.

## 5. JSON-LD

Disuntik oleh `src/components/JsonLd.astro` (satu blok `<script type="application/ld+json">`
per halaman, berisi `@graph`).

### 5.1 `WebSite` — semua halaman

```json
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.pediaversal.my.id/#website",
  "url": "https://www.pediaversal.my.id/",
  "name": "Pediaversal",
  "alternateName": "Pediaversal",
  "description": "Blog berita, tutorial, catatan, dan ulasan berbahasa Indonesia.",
  "inLanguage": "id-ID",
  "publisher": { "@id": "https://www.pediaversal.my.id/#organisasi" },
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://www.pediaversal.my.id/cari/?q={search_term_string}",
    "query-input": "required name=search_term_string"
  }
}
```

### 5.2 `BlogPosting` — halaman artikel

```json
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "@id": "https://www.pediaversal.my.id/artikel/contoh/#artikel",
  "mainEntityOfPage": "https://www.pediaversal.my.id/artikel/contoh/",
  "headline": "Judul artikel",
  "description": "Deskripsi",
  "inLanguage": "id-ID",
  "datePublished": "2026-12-01T00:00:00+07:00",
  "dateModified": "2026-12-03T00:00:00+07:00",
  "author": { "@type": "Organization", "name": "Pediaversal" },
  "publisher": { "@id": "https://www.pediaversal.my.id/#organisasi" },
  "image": "https://www.pediaversal.my.id/og-default.jpg",
  "articleSection": "Tutorial",
  "keywords": ["astro", "content-collections"],
  "wordCount": 1240,
  "isAccessibleForFree": true,
  "citation": [
    { "@type": "CreativeWork", "name": "Astro Docs — Content Collections",
      "url": "https://docs.astro.build/en/guides/content-collections/" }
  ]
}
```

`citation` diisi dari field `sumber` — mesin AI memakai ini untuk memeriksa klaim.

### 5.3 `BreadcrumbList` — halaman artikel & rubrik

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Beranda",
      "item": "https://www.pediaversal.my.id/" },
    { "@type": "ListItem", "position": 2, "name": "Tutorial",
      "item": "https://www.pediaversal.my.id/rubrik/tutorial/" },
    { "@type": "ListItem", "position": 3, "name": "Judul artikel",
      "item": "https://www.pediaversal.my.id/artikel/contoh/" }
  ]
}
```

Breadcrumb yang sama ditampilkan sebagai teks di atas judul (bukan hanya JSON-LD).

### 5.4 `Organization` (publisher) & `Person` (penulis, fase 3)

```json
{
  "@type": "Organization",
  "@id": "https://www.pediaversal.my.id/#organisasi",
  "name": "Pediaversal",
  "url": "https://www.pediaversal.my.id/",
  "parentOrganization": { "@type": "Organization", "name": "BSNG.",
    "url": "https://bsng.pediaversal.my.id/" }
}
```

## 6. `/llms.txt` dan `/llms-full.txt`

Konvensi [llms.txt](https://llmstxt.org): file teks di root yang menjelaskan situs kepada model
bahasa, agar kutipan akurat dan biaya crawl rendah.

### 6.1 `/llms.txt` (ringkas, dibangun otomatis)

Dihasilkan `src/pages/llms.txt.ts` dari `src/config/site.ts` + collection `artikel`:

```text
# Pediaversal

> Blog berita, tutorial, catatan, dan ulasan berbahasa Indonesia. Ringkas, faktual,
> sumber wajib, tanpa clickbait.

Pediaversal menaungi BSNG. (https://bsng.pediaversal.my.id). Bahasa: Indonesia (id-ID).
Aturan editorial: setiap klaim faktual bertautan sumber; koreksi ditulis terbuka.

## Rubrik
- [Tutorial](https://www.pediaversal.my.id/rubrik/tutorial/): cara menyelesaikan satu tugas.

## Artikel
- [Judul](https://www.pediaversal.my.id/artikel/slug/): deskripsi singkat.

## Tentang
- [Tentang Pediaversal](https://www.pediaversal.my.id/tentang/)
- [Feed RSS](https://www.pediaversal.my.id/rss.xml)
```

### 6.2 `/llms-full.txt` (lengkap)

Dihasilkan `src/pages/llms-full.txt.ts`: seluruh artikel terbit, teks polos, terurut tanggal,
dengan penanda jelas:

```text
# Pediaversal — arsip lengkap

## Judul artikel
URL: https://www.pediaversal.my.id/artikel/slug/
Rubrik: Tutorial
Terbit: 2026-12-01 · Diperbarui: 2026-12-03
Sumber: https://…

<isi artikel tanpa sintaks Markdown berlebih>

---
```

Keduanya dibangun saat build, jadi selalu sinkron dengan artikel yang ada — tidak mungkin basi.
Keduanya disebut di `<link rel="alternate" type="text/plain">` pada `Base.astro` dan di sitemap.

## 7. Sitemap & robots

- `@astrojs/sitemap` menghasilkan `/sitemap-index.xml` + `/sitemap-0.xml` saat build.
- Halaman non-indeks (`/cari/`, `/404/`) dikecualikan lewat opsi `filter`.
- `/llms.txt`, `/llms-full.txt`, dan `/rss.xml` dicantumkan (bukan HTML, tetapi berguna).
- Urutan `<lastmod>` mengikuti `tanggalPerbarui` bila ada, jika tidak `tanggalTerbit`.

`public/robots.txt`:

```text
User-agent: *
Allow: /
Disallow: /pagefind/

User-agent: Googlebot
Allow: /
User-agent: Bingbot
Allow: /

User-agent: OAI-SearchBot
Allow: /
User-agent: GPTBot
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: Google-Extended
Allow: /

Sitemap: https://www.pediaversal.my.id/sitemap-index.xml
```

Alasan mengizinkan crawler AI: Pediaversal hidup dari kutipan dan rujukan. Menutup GPTBot dan
kawan-kawan memindahkan konten dari jawaban AI tanpa menambah privasi apa pun (tidak ada data
pribadi di situs). Bila model monetisasi berubah, keputusan ini ditinjau di fase 2 — bukan
diubah diam-diam oleh agen.

## 8. GEO: membuat artikel pantas dikutip

Selain markup, bentuk tulisan ikut menentukan. Untuk setiap artikel:

1. **Jawab di paragraf pertama.** Asisten AI cenderung mengambil bagian awal; taruh kesimpulan
   dan angka kunci di atas, bukan di kesimpulan panjang di bawah.
2. **Judul = kalimat tanya atau kalimat berisi.** "Cara …", "Apa itu …", "Perbandingan X dan Y" —
   bukan metafora.
3. **Angka bertanggal.** "Versi 5.7.10 (rilis 1 Desember 2026)" — lebih mudah dikutip dan diverifikasi.
4. **Daftar langkah bernomor** untuk tutorial, satu aksi per langkah, hasil yang diharapkan ditulis.
5. **Kutipan pendek dan atribusi eksplisit** — memudahkan model menyebut sumber.
6. **Tabel ringkas** untuk perbandingan; model membaca tabel lebih andal daripada prosa berbelit.
7. **Tanggal pembaruan jujur.** Konten yang tampak usang tidak dikutip.
8. **Saling tautkan antar artikel** dalam satu topik, agar rantai konteks terbaca.

## 9. Daftar periksa per halaman

- [ ] `<title>` unik, ≤ 60 karakter
- [ ] `description` 50–160 karakter, kalimat utuh
- [ ] `canonical` absolut dengan garis miring akhir
- [ ] OpenGraph + Twitter card lengkap, `og:image` ≥ 1200×630
- [ ] Satu `<h1>`, heading berurutan
- [ ] JSON-LD `WebSite` di semua halaman; `BlogPosting` + `BreadcrumbList` di artikel
- [ ] Tanggal dalam `<time datetime>`, bukan hanya teks
- [ ] Sumber tampil dan bertautan
- [ ] Gambar punya `width`, `height`, `alt`
- [ ] Tidak ada konten penting yang hanya ada di gambar
- [ ] `lang="id"` pada `<html>`

## 10. Di luar fase 1

- Gambar OG dinamis per artikel — fase 3.
- `Author` schema + halaman penulis — setelah identitas penulis diputuskan `[BELUM FINAL]`.
- IndexNow (Bing/Yandex) dan ping sitemap otomatis — fase 4.
- Analitik ringan (Cloudflare Web Analytics) — fase 4, tanpa cookie.
