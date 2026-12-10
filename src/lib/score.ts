/** Ribbon color class from an award label. */
export function awardTone(award = ''): 'overall' | 'value' | 'premium' | 'other' {
  const a = award.toLowerCase();
  if (a.includes('overall')) return 'overall';
  if (/(value|budget|cheap|afford)/.test(a)) return 'value';
  if (/(premium|upgrade|splurge|pro\b|heavy)/.test(a)) return 'premium';
  return 'other';
}
