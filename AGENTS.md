# AGENTS.md — pediaversal.web

Instruksi proyek untuk agen coding. **Baca ini dulu, setiap sesi.**

## Apa ini

Situs statis **Pediaversal** — blog berita, tutorial, catatan, dan ulasan berbahasa Indonesia.
Domain: `https://www.pediaversal.my.id`. Menaungi brand **BSNG.** (`bsng.pediaversal.my.id`).

Stack: **Astro 5** (output statis) + **MDX** + **Content Collections** + **@astrojs/sitemap** +
**@astrojs/rss** + **Pagefind** + **Cloudflare Workers Static Assets**.
CSS tulisan tangan. Nol framework UI. Nol Tailwind.

Sumber kebenaran: `docs/` (mulai dari `docs/00-brief.md`). Identitas lengkap: `../pediaversal/PROFIL.md`.
Kalau kode bertentangan dengan dokumen, **dokumen menang** — perbaiki kodenya.

## Perintah

```bash
npm install                          # sekali
npm run dev                          # http://localhost:4321
npm run build                        # astro build && npx pagefind --site dist
npm run preview                      # menyajikan dist/ (Pagefind ikut)
npm run check                        # astro check (TypeScript + Astro)
npx wrangler dev                     # preview aturan Cloudflare Static Assets
npx wrangler deploy                  # deploy ke Worker pediaversal-web
```

`npm run build` **wajib lulus** sebelum tugas dianggap selesai. Pagefind harus tetap berjalan
setelah `astro build`; jangan ubah urutan script `build`.

## Aturan yang tidak boleh dilanggar

**Visual**

- Sudut **selalu 0px**. Tidak ada `border-radius` di mana pun — tombol, input, kartu, gambar,
  penanda rubrik, kotak pencarian. Reset global menulis `border-radius: 0`.
- **Tidak ada** `box-shadow`, `filter: blur()`, `backdrop-filter`, atau gradient dekoratif.
  Pemisah = garis **1px** `var(--hairline)`.
- Palet terang: dasar `#ffffff`, teks `#0a0a0a`, abu `#6b6b6b`, aksen `#0052ff` `[BELUM FINAL]`.
  **Dilarang** `#e60000` (Rebel Red BSNG.) dan latar gelap `#0a0a0a` di Pediaversal.
- Font: **Inter** (judul & body) + **JetBrains Mono** (kode, label, metadata) lewat `@fontsource`.
  Jangan pakai font lain, jangan Google Fonts CDN, jangan Anton.
- Jangan menulis hex di komponen. Hanya di `src/styles/tokens.css`.
- Aksesibilitas: fokus selalu terlihat, kontras ≥ 4.5:1, satu `<h1>` per halaman, heading berurutan,
  semua `<img>` punya `width`, `height`, `alt`.

**Konten & data**

- Rubrik **hanya** diubah di `src/config/rubrik.ts` + enum di `src/content.config.ts`. Jangan
  menulis daftar rubrik di tempat lain (navigasi, RSS, JSON-LD membaca dari situ).
- Aksen **hanya** diubah di `--aksen` (`src/styles/tokens.css`). Setelah mengganti, periksa kontras
  ≥ 4.5:1 di atas putih; aksen yang gagal ditolak untuk tautan.
- Semua yang bertanda `[BELUM FINAL]` adalah placeholder — **jangan dikarang menjadi keputusan final**.
  Kalau butuh teks/keputusan yang belum ada, tulis `TODO(copy): …` atau `TODO(keputusan): …` dan
  laporkan. Lihat `docs/00-brief.md` §7.
- Aturan editorial mengikat: sumber wajib (angka tanpa tautan tidak terbit), tanggal jujur, koreksi
  terbuka, kutipan asli, bantuan AI diakui. Lihat `docs/01-brand-dan-editorial.md` §4.
- Setiap artikel yang membahas BSNG. **wajib** menutup dengan *Pediaversal menaungi BSNG.*
- **Anti-AI Slop (sekarang dan seterusnya):** dilarang memakai em dash (`—`), curly quotes (`“”`), daftar berpola `- **Judul:** ...`, maupun frasa klise AI (*bukan sekadar*, *tak hanya*, *di tengah lanskap*, *berdiri sebagai*, *titik balik*, *di era digital*, *menjembatani*). Jalankan `npm run cek-slop` (sudah otomatis di `npm run build`).

**Teknis**

- Semua URL bergaris miring akhir (`trailingSlash: 'always'`, `build.format: 'directory'`).
  Jangan membuat tautan internal tanpa `/` di akhir.
- Canonical, OpenGraph, dan JSON-LD dibangun dari `Astro.site`/`Astro.url`, bukan string manual.
- Jangan menambah dependency tanpa bertanya. Yang terpasang hanya yang ada di `package.json`.
- Jangan membuat rute yang belum ada di `docs/02-arsitektur.md` §3. Rute baru → update dokumen dulu.
- Jangan memakai `#e60000`, `border-radius`, atau shadow "sekadar untuk mempercantik".
- Jangan menambah `wrangler.toml` (format lama). Konfigurasi hanya `wrangler.jsonc`.
- `compressHTML: false` dan `build.format: 'directory'` sengaja dipilih — jangan diubah tanpa diskusi.
- Artikel draf (`draf: true`) tidak boleh bocor ke build, sitemap, RSS, atau `llms.txt`.

## Peta file

```text
docs/                       ← sumber kebenaran (brief, brand, arsitektur, desain, SEO, roadmap)
src/config/site.ts          ← nama, URL kanonik, deskripsi, sosial, penulis default
src/config/rubrik.ts        ← SATU-SATUNYA daftar rubrik [BELUM FINAL]
src/content.config.ts       ← skema Zod collection `artikel`
src/content/artikel/        ← naskah YYYY-MM-DD-slug.mdx
src/styles/tokens.css       ← token warna, font, spasi — sumber kebenaran desain
src/styles/global.css       ← reset + tipografi dasar + prose artikel
src/layouts/Base.astro      ← <head>, canonical, OG, JSON-LD WebSite, nav, footer
src/lib/artikel.ts          ← query collection (urut, filter draf, grup rubrik/tag)
src/components/             ← Header, Footer, KartuArtikel, PenandaRubrik, JsonLd, Pencarian
src/pages/                  ← rute di docs/02-arsitektur.md §3
public/robots.txt           ← bot search + AI + sitemap
wrangler.jsonc              ← Worker Static Assets (name: pediaversal-web)
```

## Checklist sebelum melapor selesai

1. `npm run build` lulus (termasuk Pagefind).
2. Tidak ada `border-radius` / `box-shadow` / `#e60000` di kode baru:
   `rg -n "border-radius|box-shadow|e60000" src`.
3. Tautan internal bergaris miring akhir.
4. Field `[BELUM FINAL]` tidak dikarang menjadi final.
5. Dokumen di `docs/` diperbarui bila arsitektur atau keputusan berubah.
