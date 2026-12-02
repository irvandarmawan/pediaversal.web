// Konfigurasi situs Pediaversal.
// Blog statis: seluruh halaman dibangun saat build, nol runtime di server.
// Sumber kebenaran: docs/02-arsitektur.md
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.pediaversal.my.id',
  trailingSlash: 'always',

  // compressHTML dimatikan: whitespace antar elemen inline dipertahankan
  // (sama seperti bsng.web) supaya tipografi dan tanda baca tidak rewel.
  compressHTML: false,

  // 'directory' → /artikel/contoh/index.html, cocok dengan
  // html_handling "auto-trailing-slash" di Cloudflare Workers Static Assets.
  build: { format: 'directory' },

  integrations: [
    mdx(),
    // docs/04-seo-dan-ai.md §7: halaman fungsional (/cari/, /404/) dikecualikan dari sitemap.
    sitemap({
      filter: (halaman) => !/\/cari\/$/.test(halaman) && !/\/404\/?$/.test(halaman),
    }),
  ],
});
