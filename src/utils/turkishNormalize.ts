/**
 * Turkish-aware normalization for answer comparison.
 * Uses tr-TR lowercasing, then collapses ı/i so ASCII "ISTANBUL"
 * and proper "İstanbul" both match.
 */
export function normalizeTurkish(value: string): string {
  return value
    .trim()
    .replace(/\s+/g, ' ')
    .toLocaleLowerCase('tr-TR')
    .replace(/ı/g, 'i');
}
