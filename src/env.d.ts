// Tipe global Astro Pediaversal + variabel lingkungan build.
/// <reference types="astro/client" />

interface ImportMetaEnv {
  /** Diisi otomatis: `production` saat `astro build`, `development` saat `astro dev`. */
  readonly NODE_ENV: 'development' | 'production' | 'test';
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
