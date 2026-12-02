// RSS feed resmi — /rss.xml  (docs/02-arsitektur.md §3, docs/04-seo-dan-ai.md §7)
// 20 artikel terbaru, non-draf saja, tautan absolut ber-garis-miring-akhir.
import type { APIRoute } from 'astro';
import rss from '@astrojs/rss';
import { SITE } from '../config/site';
import { labelRubrik } from '../config/rubrik';
import { artikelTerbaru } from '../lib/artikel';
import { urlArtikel, urlKanonik } from '../lib/url';

export const GET: APIRoute = async (konteks) => {
  const artikel = await artikelTerbaru(20);
  const basis = (konteks.site ?? new URL(SITE.url)).href.replace(/\/+$/, '');

  return rss({
    title: `${SITE.nama} — berita, tutorial, catatan, ulasan`,
    description: SITE.deskripsi,
    site: konteks.site ?? SITE.url,
    trailingSlash: true,
    xmlns: { atom: 'http://www.w3.org/2005/Atom' },
    customData: [
      '<language>id-ID</language>',
      `<copyright>© ${new Date().getFullYear()} ${SITE.nama}</copyright>`,
      `<atom:link href="${urlKanonik('/rss.xml', basis)}" rel="self" type="application/rss+xml" />`,
    ].join(''),
    items: artikel.map((a) => ({
      title: a.data.judul,
      description: a.data.deskripsi,
      pubDate: a.data.tanggalTerbit,
      link: urlArtikel(a.id),
      author: a.data.penulis || SITE.penulisDefault,
      categories: [labelRubrik(a.data.rubrik), ...a.data.tag],
      source: {
        url: new URL(urlArtikel(a.id), `${basis}/`).href,
        title: SITE.nama,
      },
    })),
  });
};
