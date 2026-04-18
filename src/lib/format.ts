/**
 * Format a number using Indian locale (e.g. 1,00,000).
 */
export function formatINR(n: number): string {
  return Math.round(n).toLocaleString('en-IN');
}
