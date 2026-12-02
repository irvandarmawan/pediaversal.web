# 05 — Rencana Kerja

Empat fase. Fase 1 sedang berjalan; fase 2–4 dirancang tetapi **belum dikerjakan**.
Setiap fase harus bisa ditinggalkan tanpa merusak yang sudah ada.

---

## Ringkasan

| Fase | Nama | Keluaran | Status |
| :-: | :--- | :--- | :--- |
| 1 | Pondasi | Docs, config, skema, rute, token, SEO dasar, robots | **Sedang dikerjakan** |
| 2 | Revisi konsep | Rubrik final, aksen, copy `/tentang/`, artikel pertama | Menunggu user |
| 3 | CMS & fitur editorial | Keystatic/Pages CMS, OG dinamis, komentar | Menunggu fase 2 |
| 4 | Deploy & distribusi | Cloudflare produksi, IndexNow, analitik | Menunggu fase 3 |

---

## Fase 1 — Pondasi (sekarang)

**Tujuan:** kerangka yang bisa dibangun, dijalankan, dan dideploy — dengan semua keputusan
konten yang belum final ditandai jelas.

### Lingkup

- [x] `docs/00`–`docs/05` ditulis
- [x] `AGENTS.md`, `README.md`
- [x] `package.json` (Astro 5, MDX, sitemap, RSS, fontsource, pagefind)
- [x] `astro.config.mjs` (site, trailingSlash, compressHTML, build.format, integrasi)
- [x] `tsconfig.json` (`astro/tsconfigs/strict`)
- [x] `wrangler.jsonc` (Worker Static Assets)
- [x] `public/robots.txt` (bot search + AI, sitemap)
- [x] `src/config/site.ts`, `src/config/rubrik.ts` (rubrik `[BELUM FINAL]`)
- [x] `src/content.config.ts` (skema Zod)
- [x] `src/styles/tokens.css` + `global.css` (aksen `#0052ff` `[BELUM FINAL]`)
- [x] `src/layouts/Base.astro` (head, canonical, OG, JSON-LD `WebSite`)
- [x] `src/pages/`: `/`, `/artikel/`, `/artikel/[slug]/`, `/rubrik/`, `/rubrik/[rubrik]/`,
      `/tag/[tag]/`, `/cari/`, `/tentang/`, `/404/`, `/rss.xml`, `/llms.txt`, `/llms-full.txt`
- [x] `src/components/Pencarian.astro` + indeks Pagefind
- [x] `public/favicon.svg`; `public/og-default.jpg` belum ada `[BELUM FINAL]`
- [x] Artikel contoh: 1 tutorial, 1 berita, 1 catatan (`bahasBsng: true`), 1 ulasan, dan
      1 draf (`draf: true`) sebagai uji skema (bukan konten final)
- [x] `npm run build` lulus; `dist/` diperiksa terhadap daftar di `docs/00-brief.md` §8

### Batasan fase 1

- Tidak ada `npm install` sebelum user memeriksa berkas.
- Tidak ada artikel nyata (isi belum diputuskan).
- Tidak ada CMS, komentar, OG dinamis.
- Tidak ada analitik, iklan, atau tautan afiliasi.

### Definisi selesai

Build lulus, seluruh rute ada, tidak ada `border-radius`/`box-shadow`, JSON-LD valid
(diperiksa manual + validator schema.org), sitemap memuat semua halaman indeks.

---

## Fase 2 — Revisi konsep (menunggu user)

**Tujuan:** mengganti semua placeholder `[BELUM FINAL]` dengan keputusan nyata. Ini fase
**keputusan**, bukan fase koding besar.

### Input yang dibutuhkan dari user

| # | Keputusan | Dampak ke kode |
| :-: | :--- | :--- |
| 1 | Nama & jumlah rubrik final (maks 4) | `src/config/rubrik.ts` + enum skema |
| 2 | Warna aksen final (harus ≥ 4.5:1 di atas putih) | `--aksen` di `tokens.css` |
| 3 | Logo/lockup + favicon | `public/`, komponen wordmark |
| 4 | Copy `/tentang/` (siapa, kenapa, aturan editorial) | `tentang.astro` |
| 5 | Identitas penulis (nama asli / pena / redaksi) | `site.ts`, JSON-LD `author` |
| 6 | Posisi BSNG. (tetap subdomain / pindah path) | `site.ts`, navigasi |
| 7 | Model pendapatan (iklan / afiliasi / tanpa) | kebijakan tautan, `rel` |
| 8 | Frekuensi terbit realistis | kalender editorial, bukan kode |

### Pekerjaan

- [ ] Ganti rubrik & aksen (satu file masing-masing; jalankan periksa kontras)
- [ ] Tulis `/tentang/` final + halaman kebijakan koreksi bila perlu
- [ ] Terbitkan 3 artikel pertama (1 berita, 1 tutorial, 1 catatan) untuk menguji alur
- [ ] Periksa tampilan sebenarnya: keterbacaan, jarak, meta, breadcrumb
- [ ] Putuskan apakah mode gelap dibutuhkan (default: **tidak**)
- [ ] Kunci daftar `[BELUM FINAL]` di `docs/00-brief.md` §7

### Definisi selesai

Tidak ada lagi penanda `[BELUM FINAL]` pada hal yang terlihat pembaca.

---

## Fase 3 — CMS visual & fitur editorial

**Tujuan:** menulis tanpa menyentuh kode, tanpa kehilangan validasi skema.

### 3.1 CMS visual

Pilih **satu**:

| Opsi | Kelebihan | Kekurangan |
| :--- | :--- | :--- |
| **Keystatic** | Editor lokal/GitHub, tipe aman, jalan di Astro | Perlu adapter GitHub untuk editor non-lokal |
| **Pages CMS** | Ringan, tanpa biaya, langsung ke repo | Fitur lebih sedikit, ketergantungan GitHub |

Keputusan: **Keystatic** sebagai jalur utama (terintegrasi Astro), Pages CMS sebagai cadangan
bila user ingin nol konfigurasi.

- [ ] Pasang Keystatic, hubungkan ke collection `artikel` (field = skema Zod yang sama)
- [ ] Uji: artikel baru dari UI lolos validasi build tanpa edit manual
- [ ] Panduan menulis untuk user (5 langkah) di `docs/06-cms.md`

### 3.2 Gambar OG dinamis

- [ ] Endpoint `/og/[slug].png` (Satori / `@vercel/og` atau kanvas SVG → rastre)
- [ ] Desain OG: latar putih, judul Inter 700, liner hairline, penanda rubrik mono
- [ ] Sekalian jadi aset media sosial; cache immutable di edge

### 3.3 Komentar

- [ ] Pilih: Giscus (GitHub Discussions) — tanpa database, moderasi via GitHub
- [ ] Muat lazy setelah interaksi (nol JS di awal)
- [ ] Alternatif ditolak: Disqus (pelacak pihak ketiga), komentar buatan sendiri (butuh server)

### 3.4 Lain-lain

- [ ] Halaman penulis (`/penulis/[slug]/`) setelah identitas penulis final
- [ ] Pencarian bertipelan (`pagefind` filter per rubrik)
- [ ] Ekspor RSS per rubrik

---

## Fase 4 — Deploy & distribusi

**Tujuan:** tayang di produksi dengan URL kanonik yang benar dan distribusi otomatis.

### 4.1 Cloudflare

- [ ] Worker `pediaversal-web` dibuat, `npx wrangler deploy` sukses
- [ ] Custom domain `www.pediaversal.my.id` terpasang
- [ ] Redirect 301 apex → `www` (Redirect Rule Cloudflare)
- [ ] Verifikasi `html_handling: auto-trailing-slash` (tidak ada 404 slash ganda)
- [ ] Verifikasi `not_found_handling: 404-page` (status 404 + halaman kustom)
- [ ] `public/_headers`: `/_astro/*` dan `/pagefind/*` → `immutable, max-age=31536000`;
      HTML → `max-age=0, must-revalidate`
- [ ] Git integration: build command `npm run build` (agar Pagefind ikut)

### 4.2 IndexNow & sitemap

- [ ] Kunci IndexNow `[kunci]` di `public/` + skrip ping setelah deploy
- [ ] Kirim `sitemap-index.xml` ke Google Search Console & Bing Webmaster
- [ ] Ping IndexNow untuk artikel baru (via script deploy, bukan manual)

### 4.3 Verifikasi pasca-tayang

- [ ] `robots.txt` dan `sitemap-index.xml` dapat diakses
- [ ] `/llms.txt` dan `/llms-full.txt` sesuai dengan artikel yang terbit
- [ ] Rich Results Test: `BlogPosting` dan `BreadcrumbList` valid
- [ ] Lighthouse: LCP < 1.5s (mobile 4G), aksesibilitas ≥ 95, nol JS wajib
- [ ] Canonical, OG, dan RSS diuji dengan tiga artikel live
- [ ] Analytics ringan aktif (Cloudflare Web Analytics, tanpa cookie)

### Di luar cakupan (jangan dikerjakan tanpa keputusan user)

- Sistem newsletter (butuh layanan pihak ketiga)
- Iklan pihak ketiga
- SSR / fungsi Worker dinamis (komentar, pencarian server-side)
- Versi multi-bahasa

---

## Urutan ketergantungan

```text
Fase 1 (pondasi)
   └─► Fase 2 (keputusan user: rubrik, aksen, copy, penulis)
          └─► Fase 3 (CMS, OG dinamis, komentar)
                 └─► Fase 4 (deploy produksi, IndexNow, analitik)
```

Fase 4 secara teknis bisa dicoba lebih awal (staging), tetapi **domain kanonik final** dikunci
setelah fase 2, supaya tidak ada indeks URL yang berubah di tengah jalan.
