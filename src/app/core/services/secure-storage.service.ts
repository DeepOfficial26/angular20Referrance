import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class SecureStorageService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly prefix = 'ewmp_';

  setItem(key: string, value: string): void {
    if (!isPlatformBrowser(this.platformId)) return;
    try {
      const encoded = btoa(encodeURIComponent(value));
      sessionStorage.setItem(this.prefix + key, encoded);
    } catch {
      // Storage unavailable or quota exceeded
    }
  }

  getItem(key: string): string | null {
    if (!isPlatformBrowser(this.platformId)) return null;
    try {
      const encoded = sessionStorage.getItem(this.prefix + key);
      return encoded ? decodeURIComponent(atob(encoded)) : null;
    } catch {
      return null;
    }
  }

  removeItem(key: string): void {
    if (!isPlatformBrowser(this.platformId)) return;
    sessionStorage.removeItem(this.prefix + key);
  }

  clear(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    Object.keys(sessionStorage)
      .filter((k) => k.startsWith(this.prefix))
      .forEach((k) => sessionStorage.removeItem(k));
  }
}
