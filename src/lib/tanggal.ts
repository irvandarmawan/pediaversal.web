// Helper format tanggal Indonesia — tanpa dependency.
// Sumber kebenaran: docs/04-seo-dan-ai.md §3 (`<time datetime>`), §5.2 (ISO +07:00).

const NAMA_BULAN = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
] as const;

const NAMA_BULAN_PENDEK = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
] as const;

/** Zona waktu redaksi (WIB). Dipakai untuk `<time datetime>` dan JSON-LD. */
export const ZONA_WAKTU = '+07:00';

function duaDigit(n: number): string {
  return String(n).padStart(2, '0');
}

function bacaTanggal(tanggal: Date): { tahun: number; bulan: number; hari: number } {
  // Tanggal dari frontmatter (`2026-12-01`) diparse sebagai UTC; pakai komponen UTC
  // supaya tidak bergeser sehari di server dengan zona waktu negatif.
  return { tahun: tanggal.getUTCFullYear(), bulan: tanggal.getUTCMonth() + 1, hari: tanggal.getUTCDate() };
}

/** `2026-12-01` — untuk atribut `datetime` dan tanggal mesin. */
export function keIso(tanggal: Date): string {
  const { tahun, bulan, hari } = bacaTanggal(tanggal);
  return `${tahun}-${duaDigit(bulan)}-${duaDigit(hari)}`;
}

/** `2026-12-01T00:00:00+07:00` — untuk JSON-LD `datePublished`/`dateModified`. */
export function keIsoLengkap(tanggal: Date): string {
  return `${keIso(tanggal)}T00:00:00${ZONA_WAKTU}`;
}

/** `1 Desember 2026` — tampilan manusia. */
export function formatTanggal(tanggal: Date): string {
  const { tahun, bulan, hari } = bacaTanggal(tanggal);
  return `${hari} ${NAMA_BULAN[bulan - 1]} ${tahun}`;
}

/** `1 Des 2026` — metadata ringkas. */
export function formatTanggalPendek(tanggal: Date): string {
  const { tahun, bulan, hari } = bacaTanggal(tanggal);
  return `${hari} ${NAMA_BULAN_PENDEK[bulan - 1]} ${tahun}`;
}

/** `DES 2026` — label mono kapital untuk kolom tanggal di daftar artikel. */
export function formatBulanTahun(tanggal: Date): string {
  const { tahun, bulan } = bacaTanggal(tanggal);
  return `${NAMA_BULAN_PENDEK[bulan - 1].toUpperCase()} ${tahun}`;
}

/** `01` — nomor hari dua digit untuk kolom kiri daftar artikel. */
export function formatHari(tanggal: Date): string {
  return duaDigit(bacaTanggal(tanggal).hari);
}
