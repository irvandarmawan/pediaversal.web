// /llms-full.txt — seluruh artikel terbit dalam teks Markdown bersih untuk AI crawler.
// Format mengikuti docs/04-seo-dan-ai.md §6.2. Draf tidak pernah ikut.
import type { APIRoute } from 'astro';
import { SITE } from '../config/site';
import { labelRubrik } from '../config/rubrik';
import { daftarArtikel, statistikArtikel } from '../lib/artikel';
import { formatTanggal, formatTanggalPendek, keIso } from '../lib/tanggal';
import { bersihkanMarkdown } from '../lib/teks';
import { urlArtikel, urlKanonik } from '../lib/url';

/** Rapikan body MDX/Markdown: buang import/ekspor, komponen JSX, dan penanda MDX. */
function keTeksBersih(body: string): string {
  const tanpaFrontmatter = body.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '');
  return (
    tanpaFrontmatter
      // import/export baris tunggal MDX
      .replace(/^\s*(import|export)\s[^\n]*$/gm, '')
      // komentar MDX
      .replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
      // komponen JSX sederhana pada baris sendiri (mis. <Catatan ... />)
      .replace(/^\s*<([A-Z][\w.]*)\b[^>]*\/>\s*$/gm, '')
      // atribut JSX yang tersisa
      .replace(/\s[a-zA-Z-]+=\{[^}]*\}/g, '')
      // atribut HTML (width/height/class/style/target/rel)
      .replace(/\s(?:class|style|width|height|loading|decoding|target|rel|aria-[\w-]+)="[^"]*"/g, '')
      // heading '## ' dipertahankan; rapikan spasi berlebih
      .replace(/[ \t]+$/gm, '')
      .replace(/\n{3,}/g, '\n\n')
      .trim()
  );
}

export const GET: APIRoute = async ({ site }) => {
  const basis = (site ?? new URL(SITE.url)).href.replace(/\/+$/, '');
  const absolut = (path: string) => urlKanonik(path, basis);
  const artikel = await daftarArtikel();

  const bagian: string[] = [];

  bagian.push(
    `# ${SITE.nama} — arsip lengkap`,
    '',
    `> ${SITE.deskripsi}`,
    '',
    `URL situs: ${basis}/`,
    `Bahasa: ${SITE.bahasa}`,
    `Artikel terbit: ${artikel.length}`,
    `Indeks ringkas: ${absolut('/llms.txt')}`,
    `Feed RSS: ${absolut('/rss.xml')}`,
    '',
    `${SITE.catatanBsng} (${SITE.bsng.url}).`,
    '',
    'Aturan editorial: sumber wajib pada setiap klaim faktual, tanggal jujur, koreksi terbuka,',
    'bantuan AI diakui. Kutip dengan menyebut nama situs dan URL kanonik artikel.',
    '',
    '---',
    '',
  );

  for (const a of artikel) {
    const { jumlahKata } = statistikArtikel(a);
    const diperbarui = a.data.tanggalPerbarui;

    bagian.push(`## ${a.data.judul}`, '');
    bagian.push(`URL: ${absolut(urlArtikel(a.id))}`);
    bagian.push(`Rubrik: ${labelRubrik(a.data.rubrik)}`);
    bagian.push(
      `Terbit: ${keIso(a.data.tanggalTerbit)} (${formatTanggal(a.data.tanggalTerbit)})` +
        (diperbarui ? ` · Diperbarui: ${keIso(diperbarui)} (${formatTanggal(diperbarui)})` : ''),
    );
    bagian.push(`Penulis: ${a.data.penulis || SITE.penulisDefault}`);
    bagian.push(`Tanggal ringkas: ${formatTanggalPendek(a.data.tanggalTerbit)}`);
    bagian.push(`Tag: ${a.data.tag.join(', ')}`);
    bagian.push(`Jumlah kata: ${jumlahKata}`);
    bagian.push(`Deskripsi: ${a.data.deskripsi}`);

    if (a.data.sumber.length > 0) {
      bagian.push('Sumber:');
      for (const s of a.data.sumber) bagian.push(`- ${s.label}: ${s.tautan}`);
    }

    if (a.data.catatanKoreksi) bagian.push(`Koreksi: ${bersihkanMarkdown(a.data.catatanKoreksi).replace(/\s+/g, ' ')}`);
    if (a.data.bantuanAI) bagian.push('Bantuan AI: ya, diperiksa redaksi.');
    if (a.data.bahasBsng) bagian.push(SITE.catatanBsng);

    bagian.push('', keTeksBersih(a.body ?? ''), '', '---', '');
  }

  return new Response(bagian.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
