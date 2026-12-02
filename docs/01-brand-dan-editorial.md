# 01 — Brand & Editorial

Sumber kebenaran identitas dan aturan menulis. Kalau kode atau naskah bertentangan dengan dokumen
ini, **dokumen ini menang**. Turunan lengkap profil ada di `../PROFIL.md`.

---

## 1. Identitas

| | |
| :--- | :--- |
| Nama | **Pediaversal** — satu kata, kapital hanya di awal (bukan "PediaVersal") |
| Dibaca | pe-di-a-ver-sal |
| Arti | *pedia* (pengetahuan) + *versal* (universal) — pengetahuan yang berlaku lintas bidang |
| Bentuk | Blog berita, tutorial, catatan, ulasan |
| Domain | `https://www.pediaversal.my.id` (kanonik, dengan `www`) |
| Bahasa | Indonesia |
| Payung | Menaungi brand **BSNG.** — `https://bsng.pediaversal.my.id` |

Pediaversal bukan toko, bukan portofolio jasa, bukan company profile.
Tidak ada keranjang, checkout, akun, atau form yang mengirim data.

## 2. Rubrik [BELUM FINAL]

Empat rubrik di bawah adalah **usulan default**. Jumlah maksimal **empat**; nama boleh diganti
selama konsepnya tetap satu dari empat ini (berita / cara / konsep / uji). Setiap nama rubrik di
situs ditandai sebagai usulan sampai user menyetujui.

| Rubrik | Slug | Isi | Panjang |
| :--- | :--- | :--- | :--- |
| **Berita** `[BELUM FINAL]` | `berita` | Peristiwa/rilis/kebijakan terverifikasi. 5W1H di dua paragraf pertama. | 300–700 kata |
| **Tutorial** `[BELUM FINAL]` | `tutorial` | Cara menyelesaikan satu tugas, dari prasyarat sampai hasil akhir. | 700–2.000 kata |
| **Catatan** `[BELUM FINAL]` | `catatan` | Penjelasan konsep, perbandingan, konteks di balik berita. | 600–1.200 kata |
| **Ulasan** `[BELUM FINAL]` | `ulasan` | Satu alat/produk diuji; metode dan batasan pengujian ditulis terbuka. | 800–1.500 kata |

Cara mengganti rubrik: ubah **satu** file, `src/config/rubrik.ts` (label, slug, deskripsi satu
baris, warna penanda opsional), lalu sesuaikan enum di `src/content.config.ts`. Route
`/rubrik/[rubrik]/` mengikuti slug — tidak ada halaman yang perlu ditulis ulang.
Rubrik kosong tetap dirender dengan pesan "belum ada artikel" agar tidak 404.

## 3. Nada tulisan

Ringkas, tenang, jurnalistik. Menghormati waktu pembaca.

| Lakukan | Hindari |
| :--- | :--- |
| Kalimat pendek, satu ide per paragraf | Paragraf pembuka bertele-tele sebelum inti |
| Sebut angka, tanggal, versi, nama | "Baru-baru ini", "belakangan ini", "seiring perkembangan zaman" |
| Judul yang menyebut isi | Clickbait: "Wajib Tahu", "Bikin Kaget", "Ternyata Ini" |
| Kalimat aktif, subjek jelas | Kalimat pasif berantai, "dapat dilihat bahwa" |
| Kapital hanya di judul dan nama diri | KAPITAL SEMUA di tengah kalimat, emoji penekan, tanda seru |
| Istilah asing dibiarkan bila lebih tepat | Terjemahan paksa yang mengaburkan makna |

Dilarang: superlatif jualan, basa-basi pembuka, kesimpulan yang mengulang isi tanpa menambah apa pun,
penanda waktu yang tidak presisi ("kemarin", "pekan lalu" tanpa tanggal).

## 4. Standar editorial — aturan mengikat

Enam aturan berikut wajib. Naskah yang melanggar tidak terbit.

### 4.1 Sumber wajib

- Setiap klaim faktual punya tautan ke sumber aslinya. **Angka tanpa sumber tidak terbit.**
- Sumber primer diutamakan: dokumen resmi, rilis versi, pengumuman perusahaan, makalah, tangkapan
  layar pengujian sendiri.
- Sumber sekunder (media lain) boleh, tetapi harus menyebut sumber primer asal bila ada.
- Tautan sumber ditulis di badan artikel (inline) **dan** diulang di field `sumber` pada frontmatter.
- Tautan mati diperiksa saat pembaruan; arsipkan tautan rapuh (mis. `web.archive.org`).

### 4.2 Tanggal jujur

- `tanggalTerbit` (wajib) dan `tanggalPerbarui` (opsional) ditampilkan di halaman artikel.
- Artikel yang diubah secara substantif **wajib** memperbarui `tanggalPerbarui` dan menambahkan
  catatan *apa* yang berubah di `catatanPerubahan`.
- Perbaikan salah ketik kecil tidak perlu memicu perubahan tanggal.

### 4.3 Koreksi terbuka

- Salah tulis → perbaiki isi, lalu tambahkan blok **Koreksi** di akhir artikel: apa yang salah,
  apa yang benar, tanggal koreksi, sumber pembenar.
- Jangan menghapus artikel bermasalah secara diam-diam. Kalau ditarik, tulis alasan di artikelnya.

Format blok koreksi:

```md
> **Koreksi (12 Des 2026).** Versi awal menyebut harga Rp149.000. Harga resmi Rp159.000 menurut
> [pengumuman resmi](https://contoh.tld/pengumuman). Paragraf 3 sudah diperbaiki.
```

### 4.4 Kutipan asli

- Kutipan hanya dari pernyataan yang benar-benar ada, dengan tautan ke aslinya.
- Tidak ada narasumber rekaan, tidak ada atribusi yang dilebihkan.
- Kutipan diterjemahkan → tandai `[terjemahan]` dan sertakan teks aslinya pada `catatan` bila krusial.

### 4.5 Bantuan AI diakui

- Artikel yang disusun dengan bantuan AI **wajib** diperiksa manusia.
- Setiap langkah tutorial dijalankan sendiri sebelum terbit.
- Bila bantuan AI substansial, cantumkan satu baris di akhir artikel: *Artikel ini disusun dengan
  bantuan AI dan diperiksa redaksi.*

### 4.6 Satu artikel satu maksud

- Kalau bahasan melebar, pecah menjadi dua artikel dan saling tautkan.
- Judul menjawab satu pertanyaan. Field `deskripsi` = ringkasan 1–2 kalimat, bukan pengulangan judul.

## 5. Catatan BSNG.

BSNG. adalah brand di bawah Pediaversal; situsnya `bsng.pediaversal.my.id`.

- BSNG. disebut **sebagai subjek** kalau memang relevan, bukan sebagai iklan.
- Setiap artikel yang membahas BSNG. **wajib** menutup dengan satu baris: *Pediaversal menaungi BSNG.*
- Blog **tidak** dipakai untuk hard selling: tanpa urgensi buatan, tanpa kode diskon sebagai daya
  tarik utama, tanpa "checkout sekarang".
- Aturan palet, tipografi, dan nada BSNG. **tidak berlaku otomatis** untuk Pediaversal. Lihat §6.

## 6. Pemisahan visual dari BSNG.

Pediaversal dan BSNG. berada di domain yang sama, jadi kesalahan palet langsung terbaca sebagai
"brand tertukar". Karena itu, aturan keras:

| | BSNG. | **Pediaversal** |
| :--- | :--- | :--- |
| Dasar | `#0a0a0a` (gelap) | **`#ffffff` (terang)** |
| Teks | `#ffffff` | **`#0a0a0a`** |
| Abu | `#808080` | **`#6b6b6b`** |
| Aksen | `#e60000` (Rebel Red) | **`#0052ff`** `[BELUM FINAL]` |
| Display | Anton | **Inter** |
| Detail/mono | JetBrains Mono | **JetBrains Mono** |

- **Dilarang** memakai `#e60000` di Pediaversal — bahkan untuk tautan galat atau penanda rubrik.
- Pediaversal selalu **terang di atas putih**. Tidak ada mode gelap di fase 1.
- Yang ditumpang dari BSNG. hanya **disiplinnya**: sudut 0px, hairline 1px, tanpa shadow/blur,
  dan tipografi tegas. Bukan warnanya.

## 7. Metadata editorial (frontmatter)

Setiap artikel wajib punya: `judul`, `deskripsi`, `tanggalTerbit`, `rubrik`, `penulis`, `tag`.
Field opsional: `tanggalPerbarui`, `catatanPerubahan`, `sampul`, `sampulAlt`, `draf`, `sumber`,
`catatanKoreksi`, `bantuanAI`. Skema lengkap ada di `docs/02-arsitektur.md` §5.

Nama file artikel: `YYYY-MM-DD-slug.mdx`, dengan `slug` sama dengan URL-nya.
