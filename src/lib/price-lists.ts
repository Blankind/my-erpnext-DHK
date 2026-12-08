/**
 * Single source of truth untuk pricelist DHK.
 * header = nama kolom di file Excel upload, name = nama Price List di ERPNext (persis).
 * Tambah pricelist baru cukup di sini.
 */
export const PRICE_LISTS = [
  { header: '99', name: 'Grosir' },
  { header: '88', name: '88' },
  { header: '89', name: 'LM 88' },
  { header: '90', name: 'BG 88' },
] as const;

export const PRICE_LIST_NAMES: string[] = PRICE_LISTS.map((p) => p.name);
export const PRICE_LIST_HEADERS: string[] = PRICE_LISTS.map((p) => p.header);
export const PRICE_LIST_BY_HEADER: Record<string, string> = Object.fromEntries(
  PRICE_LISTS.map((p) => [p.header, p.name])
);
