// /llms.txt — ringkasan situs + indeks artikel untuk LLM.
// Konvensi llmstxt.org; isi mengikuti docs/04-seo-dan-ai.md §6.1.
// Dibangun saat build dari src/config/site.ts + collection artikel → tidak mungkin basi.
// Artikel draf tidak pernah ikut karena `daftarArtikel()` menyaringnya.
import type { APIRoute } from 'astro';
import { SITE } from '../config/site';
import { RUBRIK } from '../config/rubrik';
import { daftarArtikel } from '../lib/artikel';
import { formatTanggal } from '../lib/tanggal';
import { urlArtikel, urlKanonik, urlRubrik } from '../lib/url';

export const GET: APIRoute = async ({ site }) => {
  const basis = (site ?? new URL(SITE.url)).href.replace(/\/+$/, '');
  const absolut = (path: string) => urlKanonik(path, basis);
  const artikel = await daftarArtikel();

  const baris: string[] = [];

  baris.push(`# ${SITE.nama}`, '');
  baris.push(
    `> ${SITE.deskripsi}`,
    '',
    `${SITE.catatanBsng} (${SITE.bsng.url}). Bahasa: Indonesia (${SITE.bahasa}).`,
    'Aturan editorial: setiap klaim faktual bertautan sumber; koreksi ditulis terbuka;',
    'bantuan AI diakui; tanggal terbit dan pembaruan ditampilkan jujur.',
    '',
  );

  baris.push('## Rubrik', '');
  for (const r of RUBRIK) {
    const tanda = r.final ? '' : ' [BELUM FINAL]';
    baris.push(`- [${r.label}](${absolut(urlRubrik(r.slug))})${tanda}: ${r.deskripsi}`);
  }
  baris.push('');

  baris.push(`## Artikel (${artikel.length} terbit, terbaru dulu)`, '');
  if (artikel.length === 0) {
    baris.push('- Belum ada artikel terbit.');
  } else {
    for (const a of artikel) {
      baris.push(
        `- [${a.data.judul}](${absolut(urlArtikel(a.id))}): ${a.data.deskripsi} ` +
          `(${SITE.nama} · rubrik ${a.data.rubrik} · ${formatTanggal(a.data.tanggalTerbit)})`,
      );
    }
  }
  baris.push('');

  baris.push('## Arsip teks lengkap', '');
  baris.push(`- [llms-full.txt](${absolut('/llms-full.txt')}): seluruh artikel terbit dalam teks Markdown.`);
  baris.push('');

  baris.push('## Tentang', '');
  baris.push(`- [Tentang ${SITE.nama}](${absolut('/tentang/')})`);
  baris.push(`- [Arsip artikel](${absolut('/artikel/')})`);
  baris.push(`- [Daftar rubrik](${absolut('/rubrik/')})`);
  baris.push(`- [Feed RSS](${absolut('/rss.xml')})`);
  baris.push(`- [Sitemap](${absolut('/sitemap-index.xml')})`);
  baris.push('');

  baris.push(
    '## Catatan penggunaan',
    '',
    `Kutip dengan menyebut ${SITE.nama} dan URL kanonik artikel. Tanggal terbit tiap artikel`,
    'tercantum pada indeks di atas; jangan mengutip versi tanpa tanggal. Semua URL memakai',
    'garis miring akhir. Isi situs boleh dirayapi crawler mesin pencari maupun asisten AI',
    'sesuai public/robots.txt.',
    '',
  );

  return new Response(baris.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
