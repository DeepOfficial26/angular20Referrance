import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'search', standalone: true, pure: true })
export class SearchPipe implements PipeTransform {
  transform<T extends Record<string, unknown>>(items: T[], term: string, keys: (keyof T)[]): T[] {
    if (!term?.trim()) return items;
    const lower = term.toLowerCase();
    return items.filter((item) =>
      keys.some((key) => String(item[key] ?? '').toLowerCase().includes(lower)),
    );
  }
}

@Pipe({ name: 'sort', standalone: true, pure: true })
export class SortPipe implements PipeTransform {
  transform<T>(items: T[], key: keyof T, direction: 'asc' | 'desc' = 'asc'): T[] {
    return [...items].sort((a, b) => {
      const av = a[key];
      const bv = b[key];
      const cmp = av < bv ? -1 : av > bv ? 1 : 0;
      return direction === 'asc' ? cmp : -cmp;
    });
  }
}

@Pipe({ name: 'truncate', standalone: true, pure: true })
export class TruncatePipe implements PipeTransform {
  transform(value: string, limit = 50, suffix = '...'): string {
    if (!value || value.length <= limit) return value ?? '';
    return value.substring(0, limit) + suffix;
  }
}

@Pipe({ name: 'relativeTime', standalone: true, pure: false })
export class RelativeTimePipe implements PipeTransform {
  transform(value: string | Date): string {
    const date = typeof value === 'string' ? new Date(value) : value;
    const diff = Date.now() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return 'just now';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  }
}

@Pipe({ name: 'safeHtml', standalone: true, pure: true })
export class SafeHtmlPipe implements PipeTransform {
  transform(value: string): string {
    return value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
}

@Pipe({ name: 'impureCounter', standalone: true, pure: false })
export class ImpureCounterPipe implements PipeTransform {
  private counter = 0;
  transform(value: unknown): string {
    this.counter++;
    return `${value} (rendered ${this.counter}x)`;
  }
}
