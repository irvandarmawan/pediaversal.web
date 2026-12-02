// Skema Content Collections — collection `artikel`.
// Sumber kebenaran: docs/02-arsitektur.md §5 dan docs/01-brand-dan-editorial.md §7.
//
// Prinsip: skema menolak data kosong saat build. Salah tulis rubrik = build gagal,
// bukan artikel hilang diam-diam. Artikel `draf: true` disaring di src/lib/artikel.ts.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { SLUG_RUBRIK } from './config/rubrik';

const artikel = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/artikel' }),
  schema: ({ image }) =>
    z
      .object({
        /** Dipakai sebagai <title>; batas 70 karakter per skema arsitektur. */
        judul: z.string().min(10).max(70),
        /** Meta description & ringkasan kartu. 50–160 karakter agar tidak terpotong mesin pencari. */
        deskripsi: z.string().min(50).max(160),
        tanggalTerbit: z.coerce.date(),
        tanggalPerbarui: z.coerce.date().optional(),
        /** Apa yang berubah saat `tanggalPerbarui` diisi — docs/01 §4.2. */
        catatanPerubahan: z.string().optional(),
        /** Enum rubrik: satu-satunya daftar ada di src/config/rubrik.ts. */
        rubrik: z.enum(SLUG_RUBRIK),
        /** Tag slug: lowercase, angka, tanda hubung. */
        tag: z.array(z.string().regex(/^[a-z0-9-]+$/)).min(1).max(5),
        penulis: z.string().default('Pediaversal'),
        /** Cukup nama file gambar di dalam folder artikel. */
        sampul: image().optional(),
        /** Wajib bila `sampul` diisi (lihat refine di bawah). */
        sampulAlt: z.string().optional(),
        /** Sumber tertaut: diulang dari tautan inline di badan artikel — docs/01 §4.1. */
        sumber: z.array(z.object({ tautan: z.string().url(), label: z.string().min(1) })).default([]),
        /** Blok koreksi terbuka — docs/01 §4.3. */
        catatanKoreksi: z.string().optional(),
        /** Bantuan AI substansial wajib diakui — docs/01 §4.5. */
        bantuanAI: z.boolean().default(false),
        /** Artikel yang membahas BSNG. wajib menutup dengan "Pediaversal menaungi BSNG." */
        bahasBsng: z.boolean().default(false),
        draf: z.boolean().default(false),
        /** Artikel unggulan untuk beranda. */
        unggulan: z.boolean().default(false),
      })
      .refine((d) => !d.sampul || !!d.sampulAlt, {
        message: 'sampulAlt wajib bila sampul diisi',
      })
      .refine((d) => !d.tanggalPerbarui || d.tanggalPerbarui >= d.tanggalTerbit, {
        message: 'tanggalPerbarui tidak boleh lebih awal dari tanggalTerbit',
      }),
});

export const collections = { artikel };
