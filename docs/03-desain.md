# 03 — Desain

Sistem desain modern minimalis untuk Pediaversal. Sumber kebenaran visual.
Kalau kode bertentangan dengan dokumen ini, **dokumen ini menang**.

Pediaversal meminjam **disiplin** BSNG. (sudut 0px, hairline, tanpa efek), bukan **paletnya**.
Situs ini terang; BSNG. gelap. Keduanya tidak boleh tertukar.

---

## 1. Aturan keras

1. **Sudut selalu 0px.** Tidak ada `border-radius` di mana pun — tombol, input, gambar, kartu,
   penanda rubrik, kotak pencarian. Reset CSS menulis `border-radius: 0` global.
2. **Pemisah = garis 1px.** Semua pembatas antar bagian, kartu, dan baris tabel adalah hairline
   `1px solid var(--hairline)`. Tidak boleh 2px, tidak boleh garis putus-putus dekoratif.
3. **Tanpa drop-shadow, blur, gradient, atau glassmorphism.** Kedalaman dibangun lewat jarak,
   garis, dan berat tipografi — bukan bayangan.
4. **Margin diistimewakan.** Ruang kosong adalah bagian desain. Jangan isi dengan dekorasi.
5. **Satu aksen saja.** `--aksen` untuk tautan, penanda rubrik aktif, dan fokus. Tidak untuk
   body text panjang.
6. **Tanpa animasi hiasan.** Transisi hanya untuk umpan balik interaktif (`background`, `color`),
   ≤ 120ms, dan dihormati `prefers-reduced-motion`.

## 2. Token warna (terang)

Semua di `src/styles/tokens.css`. **Jangan menulis hex di komponen.**

| Token | Nilai | Pakai untuk | Jangan untuk |
| :--- | :--- | :--- | :--- |
| `--dasar` | `#ffffff` | Latar seluruh situs | — |
| `--teks` | `#0a0a0a` | Judul, body, tautan nav | — |
| `--abu` | `#6b6b6b` | Metadata, label, deskripsi sekunder | Body artikel yang harus dibaca lama |
| `--aksen` | `#0052ff` `[BELUM FINAL]` | Tautan, penanda rubrik, fokus | Body text, area > 5% layar |
| `--hairline` | `rgba(10, 10, 10, 0.14)` | Semua pemisah 1px | — |
| `--permukaan` | `#f6f6f6` | Latar blok kode, catatan, kotak sumber | Latar halaman penuh |
| `--galat` | `#a30000` | Pesan galat form/kode | Aksen dekoratif |

Turunan yang diizinkan hanya: `--hairline`, `--permukaan`, dan `color-mix()` untuk hover tautan.
**Dilarang** `#e60000` (Rebel Red BSNG.) di mana pun.

### Kontras (terukur)

- `#0a0a0a` di `#ffffff` → 19.9:1 ✅ AAA
- `#6b6b6b` di `#ffffff` → 5.3:1 ✅ AA (teks normal)
- `#0052ff` di `#ffffff` → 5.5:1 ✅ AA — aman untuk tautan body text
- `#a30000` di `#ffffff` → 7.5:1 ✅ AAA

Mengganti aksen: ubah **satu baris** `--aksen` di `src/styles/tokens.css`. Setelah itu jalankan
ulang pemeriksaan kontras — aksen yang gagal 4.5:1 di atas putih **ditolak** untuk tautan.

## 3. Tipografi

Dua keluarga, self-host lewat npm (`@fontsource`), tanpa CDN:

| Peran | Font | Paket | Bobot | Ukuran |
| :--- | :--- | :--- | :--- | :--- |
| Judul & body | **Inter** | `@fontsource/inter` | 400, 500, 700 | lihat skala §4 |
| Kode, label, metadata | **JetBrains Mono** | `@fontsource/jetbrains-mono` | 400, 700 | 12–14px |

Pemuatan: import di `Base.astro` —

```ts
import '@fontsource/inter/latin-400.css';   // subset latin saja: bahasa situs Indonesia
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';   // dipakai <strong> (600)
import '@fontsource/inter/latin-700.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/latin-500.css';

// preload dua file utama — Vite memberi hash, jadi impor URL-nya:
import inter400 from '@fontsource/inter/files/inter-latin-400-normal.woff2?url';
import inter700 from '@fontsource/inter/files/inter-latin-700-normal.woff2?url';
```

Subset non-latin (cyrillic, greek, vietnamese) **tidak** diimpor: isinya teks Indonesia dan
kode berbahasa Inggris, sedangkan setiap subset menambah file CSS + font ke `dist/`.
Vite memecah file font ke `/_astro/` dan memberi hash; tidak ada request pihak ketiga.
Set `font-display: swap` bawaan `@fontsource`; preload hanya dua file utama (Inter 400, 700).
Total berkas font hasil build: 6 (latin saja), bukan 40+.

Aturan:

- Inter untuk semua teks yang dibaca berurutan. JetBrains Mono **hanya** untuk: tanggal, label
  rubrik, tag, penanda waktu baca, kode inline, dan blok kode. Tidak untuk body paragraf.
- Judul memakai `font-weight: 700`, `letter-spacing: -0.02em`, `line-height: 1.15`.
- Body artikel: `17px`, `line-height: 1.7`, lebar maksimum **68ch**.
- Huruf kapital **hanya** di judul, nama diri, dan label mono yang seluruhnya kapital.

## 4. Skala tipe & spasi

```css
--t-h1: clamp(32px, 4.2vw, 52px);
--t-h2: clamp(24px, 2.6vw, 32px);
--t-h3: clamp(19px, 1.8vw, 22px);
--t-lead: clamp(18px, 1.8vw, 21px);
--t-body: 17px;
--t-mono: 13px;
--t-label: 11px;   /* mono, kapital, letter-spacing .12em */
```

Spasi memakai skala 4px:

```css
--s1: 4px;  --s2: 8px;  --s3: 12px; --s4: 16px; --s5: 24px;
--s6: 32px; --s7: 48px; --s8: 64px; --s9: 96px; --s10: 128px;
```

## 5. Grid editorial

- Wadah konten: `max-width: 1200px`, padding samping `clamp(20px, 5vw, 56px)`.
- **Halaman artikel memakai grid dua kolom** di layar ≥ 960px: kolom isi `minmax(0, 68ch)` di kiri,
  metadata (rubrik, tanggal, waktu baca, daftar sumber) di kanan dengan lebar `220px`,
  dipisah hairline vertikal 1px. Di mobile metadata pindah ke atas judul.
- Beranda/arsip: daftar baris dipisah hairline, bukan grid kartu berbayang-bayang. Nomor atau
  tanggal di kolom kiri mono, judul + deskripsi di kanan. Di mobile bertumpuk.
- Jarak antar bagian disiplin: satu nilai `--s9` untuk pemisah besar, `--s6` untuk blok dalam.

```text
Desktop artikel
┌──────────────────────────────────────────────────────────────┐
│ HEADER — wordmark kiri · nav kanan · hairline bawah          │
├─────────────────────────────────┬────────────────────────────┤
│ KICKER (mono)  RUBRIK · TANGGAL │                            │
│ JUDUL H1 — tegas, 1.15          │  RINGKASAN / META          │
│ Deskripsi (lead)                │  ------------------------  │
│                                 │  terkait                   │
│ Isi artikel, 68ch               │                            │
│                                 │                            │
├─────────────────────────────────┴────────────────────────────┤
│ SUMBER · KOREKSI · FOOTER (hairline atas)                    │
└──────────────────────────────────────────────────────────────┘
```

## 6. Komponen dasar

| Komponen | Aturan |
| :--- | :--- |
| Header | Tinggi 72px, hairline bawah, wordmark Inter 700, nav Inter 500. |
| Tautan nav | `--teks`, hover → `--aksen` + garis bawah 1px (bukan tebal). |
| Tautan body | `--aksen`, garis bawah 1px `currentColor`; hover tetap, hilang garis bawah. |
| Penanda rubrik | Mono 11px kapital, letter-spacing `.12em`, border 1px `--aksen`, padding 2px 6px, radius 0. |
| Kartu artikel | Bukan kotak. Baris dipisah hairline (atas + bawah), padding vertikal `--s5`. |
| Tombol | Kotak, border 1px `--teks`, latar transparan, teks mono 12px kapital; hover latar `--teks`, teks `--dasar`. |
| Tautan fokus | `outline: 2px solid var(--aksen); outline-offset: 2px;` — tidak boleh dihapus. |
| Blok kode | Latar `--permukaan`, border hairline, mono 14px, padding `--s5`, radius 0, scroll horizontal. |
| Sumber / Koreksi | Blok `--permukaan`, border kiri 3px `--aksen` (sumber) atau `--galat` (koreksi), judul mono kapital. |
| Form pencarian | Input border 1px + hairline bawah, tanpa radius, tanpa shadow, mono. |
| 404 | Judul besar, satu kalimat, tautan kembali. Tanpa ilustrasi. |

## 7. Aksesibilitas

- Kontras semua teks ≥ 4.5:1 (diukur di atas).
- Fokus selalu terlihat. Jangan `outline: none` tanpa pengganti.
- Struktur heading berurutan, satu `<h1>` per halaman.
- Gambar wajib `alt`; gambar dekoratif `alt=""`.
- Semua interaksi pakai elemen native (`<a>`, `<button>`, `<input type="search">`).
- `prefers-reduced-motion: reduce` → transisi dimatikan.

## 8. Pembagian yang tegas

Tidak boleh di salinan CSS Pediaversal:

- `border-radius` selain `0`
- `box-shadow`, `filter: blur()`, `backdrop-filter`
- `linear-gradient` / `radial-gradient` dekoratif
- `#e60000`, `#0a0a0a` sebagai latar halaman, atau font **Anton**
