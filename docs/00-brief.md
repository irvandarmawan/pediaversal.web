# 00 — Brief

Dokumen ini menjawab: **kenapa situs ini ada, untuk siapa, dan apa yang belum diputuskan.**
Bagian bertanda **[BELUM FINAL]** belum diputuskan user — jangan dikarang oleh agen.

Rujukan identitas lengkap ada di `../PROFIL.md` (workspace `pediaversal`).

---

## 1. Apa yang dibangun

Situs web **Pediaversal** di `https://www.pediaversal.my.id` — blog berita, tutorial, catatan,
dan ulasan berbahasa Indonesia. Repo ini (`pediaversal.web`) adalah **fase 1: pondasi** —
dokumentasi, konfigurasi, dan kerangka teknis sebelum isi blog ditentukan.

Fase 1 **tidak** berisi artikel, tema final, atau keputusan konten. Tujuannya: begitu user
memutuskan konsep isi, tinggal menambah konten ke kerangka yang sudah jalan.

## 2. Posisi

Blog yang menulis hal teknis dan faktual dengan bahasa yang bisa langsung dipakai —
berita yang diverifikasi, tutorial yang sudah dijalankan sampai selesai.

Dua janji yang membedakan dari blog agregasi:

1. **Angka punya sumber.** Tidak ada klaim faktual tanpa tautan asal.
2. **Tutorial sudah dijalankan.** Langkah ditulis dari percobaan, bukan ringkasan dokumentasi.

Pediaversal **bukan** toko, bukan portofolio jasa, bukan company profile.
Ia menaungi brand **BSNG.** (`bsng.pediaversal.my.id`), tetapi visual dan nadanya **terpisah**.
Berita adalah salah satu produknya, tetapi berita palsu, dan artikel tidak pernah ditulis sebagai
iklan terselubung.

## 3. Siapa pembacanya

1. **Pembaca Indonesia yang ingin menyelesaikan sesuatu** — perangkat, web, software, produktivitas.
   Datang dari pencarian, butuh langkah yang benar, tidak punya waktu membaca ringkasan berantakan.
2. **Pembaca berita teknologi** yang lelah clickbait dan terjemahan mesin.
3. **Dua lapis kemampuan**: pemula yang butuh urutan langkah jelas, praktisi yang butuh detail
   yang biasanya dilewatkan.

## 4. Tugas situs, berurutan

1. **Menyajikan tulisan yang bisa dipercaya** — sumber terlihat, tanggal terbit dan pembaruan jujur.
2. **Mudah dirayapi mesin** — HTML semantik, sitemap, RSS, `llms.txt`, JSON-LD. Pembaca bukan
   hanya manusia; mesin pencari dan asisten AI juga harus bisa memahami isi.
3. **Nyaman dibaca lama** — tipografi tegas, kontras tinggi, tanpa gangguan visual.
4. **Mudah dirawat satu orang** — konten berupa file Markdown/MDX, build statis, tanpa database.

## 5. Stack: mengapa Astro + Content Collections

Keputusan ini diambil sadar, bukan karena tren. Yang dibandingkan adalah **WordPress self-hosted**
(rencana awal di `PROFIL.md` §9) dengan **Astro + Content Collections**.

| Aspek | WordPress self-hosted | **Astro + Content Collections** |
| :--- | :--- | :--- |
| Model konten | Disimpan di MySQL, dirender saat request | File `.md`/`.mdx` di repo, divalidasi skema saat build |
| Keamanan | Plugin pihak ketiga = permukaan serang; `wp-admin` jadi target | Tidak ada database, tidak ada login, tidak ada PHP = tidak ada yang bisa dibobol |
| Performa | Butuh cache, plugin, tuning PHP/DB | HTML statis dari CDN, nol JS default, LCP cepat |
| SEO & AI-friendly | Tergantung plugin dan tema; HTML sering berlapis `<div>` | HTML yang ditulis sendiri: semantic, JSON-LD, `/llms.txt`, kontrol penuh `<head>` |
| Konsistensi data | Tidak ada validasi; field bisa kosong | Skema Zod menolak artikel tanpa `judul`, `tanggal`, atau `rubrik` |
| Biaya & perawatan | Server, update inti/plugin, backup DB | Statis di Cloudflare Workers, ~nol biaya, tanpa patch bulanan |
| Riwayat & revisi | Bergantung DB | Riwayat Git: siapa mengubah apa, kapan |
| Kecepatan terbit | Cepat via editor visual | Cukup tekan simpan file; CMS visual menyusul di fase 3 |

**Keputusan:** Astro + Content Collections, output statis, dideploy ke
**Cloudflare Workers Static Assets**. CMS visual (Keystatic / Pages CMS) masuk fase 3
(`docs/05-rencana-kerja.md`) — bukan sekarang, dan tanpa mengubah format konten.

Yang **dikorbankan** dibanding WordPress, secara jujur:

- Editor non-teknis belum punya UI menulis sampai fase 3.
- Komentar tidak ada sampai fase 3.
- Tidak ada dashboard statistik bawaan.

Ketiganya dijadwalkan, bukan dilupakan.

## 6. Prinsip kerja (fase 1)

1. **Kerangka dulu, isi belakangan.** Semua yang berkaitan dengan konsep isi diberi tanda
   `[BELUM FINAL]` dan dijaga modular.
2. **Nol dekorasi.** Sudut 0px, garis hairline 1px, tanpa shadow/blur. Lihat `docs/03-desain.md`.
3. **Satu sumber kebenaran.** Rubrik di `src/content.config.ts` + `src/config/rubrik.ts`.
   Warna di `src/styles/tokens.css`. Jangan menulis ulang di tempat lain.
4. **Aman untuk mesin.** Setiap halaman wajib punya canonical, OpenGraph, dan JSON-LD.

## 7. Daftar item [BELUM FINAL]

Semua item di bawah ini **belum keputusan user**. Agen tidak boleh mengarang jawaban final;
gunanya hanya sebagai placeholder yang bisa langsung diganti.

| # | Item | Nilai sementara di repo | Lokasi ubah |
| :-: | :--- | :--- | :--- |
| 1 | **Rubrik** (jumlah & nama) | Berita, Tutorial, Catatan, Ulasan — usulan 4, boleh diganti, maks 4 | `src/content.config.ts`, `src/config/rubrik.ts` |
| 2 | **Warna aksen** | `#0052FF` bertanda `[BELUM FINAL]` | `src/styles/tokens.css` (`--aksen`) |
| 3 | **Logo / lockup** | Belum ada — pakai wordmark teks | `public/` |
| 4 | **Favicon & gambar OG default** | Belum ada | `public/` |
| 5 | **Copy halaman /tentang/** | Paragraf rintisan, ditandai `TODO(copy)` | `src/pages/tentang/index.astro` |
| 6 | **Model pendapatan** | Tanpa monetisasi | — |
| 7 | **Identitas penulis** | Redaksi "Pediaversal" | `src/config/site.ts` |
| 8 | **Posisi BSNG.** | Subdomain tetap `bsng.pediaversal.my.id` | `docs/01-brand-dan-editorial.md` |
| 9 | **Frekuensi terbit** | Usulan 2 artikel/minggu (1 berita, 1 tutorial) | `docs/05-rencana-kerja.md` |
| 10 | **Nama domain kanonik** | `www.pediaversal.my.id` (apex → www) | `astro.config.mjs`, `public/robots.txt` |

Aturan: setiap penggantian item di atas cukup mengubah **satu tempat** yang tertulis di kolom
"Lokasi ubah". Kalau ternyata harus mengubah lebih dari satu tempat, itu bug arsitektur —
laporkan, jangan tempel solusinya.

## 8. Ukuran keberhasilan (fase 1)

Fase 1 dianggap selesai kalau, setelah `npm install` dan `npm run build`:

- `dist/` berisi `/`, `/artikel/`, `/rubrik/berita/` (dan tiga rubrik lain), `/tag/`, `/cari/`,
  `/tentang/`, `/llms.txt`, `/llms-full.txt`, `/rss.xml`, `/sitemap-index.xml`, `/404.html`.
- `dist/pagefind/` ada (indeks pencarian dari `pagefind`).
- Setiap halaman artikel punya JSON-LD `BlogPosting`, canonical absolut, dan OpenGraph.
- `npx wrangler deploy` menyajikan situs dengan trailing slash konsisten dan 404 kustom.
- Tidak ada `border-radius` atau `box-shadow` di CSS mana pun.

Metrik lalu lintas (klik organik, kutipan oleh asisten AI) baru diukur setelah fase 2–4 terisi.
