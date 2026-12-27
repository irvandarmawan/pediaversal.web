#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const ARTIKEL_DIR = path.join(ROOT, 'src/content/artikel');

const KLISE_AI = [
  /\bbukan sekadar\b/i,
  /\btak hanya\b/i,
  /\btidak hanya\b/i,
  /\blebih dari sekadar\b/i,
  /\bdi tengah lanskap\b/i,
  /\blanskap\b/i,
  /\bberdiri sebagai\b/i,
  /\bberperan sebagai\b/i,
  /\bberfungsi sebagai\b/i,
  /\bmenjadi saksi\b/i,
  /\btitik balik\b/i,
  /\btonggak sejarah\b/i,
  /\bfondasi utama\b/i,
  /\bnapas utamanya\b/i,
  /\bdi era digital\b/i,
  /\bsecara keseluruhan\b/i,
  /\bsebagai penutup\b/i,
  /\btidak dapat dipungkiri\b/i,
  /\btak dapat dipungkiri\b/i,
  /\bmenggarisbawahi\b/i,
  /\bmenjadi bukti nyata\b/i,
  /\bperan krusial\b/i,
  /\bmenjembatani\b/i,
];

function stripCodeBlocks(md) {
  return md
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`[^`\n]+`/g, '');
}

let errorCount = 0;

if (fs.existsSync(ARTIKEL_DIR)) {
  const files = fs.readdirSync(ARTIKEL_DIR).filter((f) => f.endsWith('.mdx')).sort();
  for (const file of files) {
    const full = path.join(ARTIKEL_DIR, file);
    const raw = fs.readFileSync(full, 'utf8');
    const parts = raw.split('---');
    if (parts.length < 3) continue;
    const fm = parts[1];
    if (/^\s*draf:\s*true\s*$/m.test(fm)) continue;

    const body = stripCodeBlocks(parts.slice(2).join('---'));
    const lines = body.split('\n');

    lines.forEach((line, idx) => {
      const lineNo = idx + 1;
      if (line.includes('—')) {
        console.error(`[slop] ${file} (body:${lineNo}): em dash (—) ditemukan — ganti koma, titik, atau kurung.`);
        errorCount++;
      }
      if (/[“”‘’]/.test(line)) {
        console.error(`[slop] ${file} (body:${lineNo}): curly quote ditemukan — pakai kutip lurus (" atau ').`);
        errorCount++;
      }
      if (/^\s*(?:-|\*|\d+\.)\s+\*\*[^*]+[:：]\*\*/.test(line)) {
        console.error(`[slop] ${file} (body:${lineNo}): pola daftar "- **Judul:** ..." ditemukan — tulis sebagai paragraf atau daftar biasa.`);
        errorCount++;
      }
      for (const re of KLISE_AI) {
        const m = line.match(re);
        if (m) {
          console.error(`[slop] ${file} (body:${lineNo}): frasa klise AI "${m[0]}" ditemukan — tulis lebih langsung.`);
          errorCount++;
        }
      }
    });
  }
}

if (errorCount > 0) {
  console.error(`\n[cek-slop] Gagal: ditemukan ${errorCount} pola AI slop. Perbaiki sebelum build.`);
  process.exit(1);
}

console.log('[cek-slop] OK: tidak ada pola AI slop di artikel terbit.');
