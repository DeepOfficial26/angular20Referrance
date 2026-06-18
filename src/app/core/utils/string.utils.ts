/**
 * string.utils.ts — String Formatting & Validation Helpers
 */
export function capitalize(value: string): string {
  if (!value) return '';
  return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-');
}

export function truncate(value: string, maxLength: number, suffix = '...'): string {
  if (!value || value.length <= maxLength) return value ?? '';
  return value.substring(0, maxLength) + suffix;
}
