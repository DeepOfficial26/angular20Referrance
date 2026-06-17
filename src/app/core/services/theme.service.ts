import { Injectable, signal, computed } from '@angular/core';

export type ThemeMode = 'light' | 'dark' | 'custom';

export interface CustomTheme {
  primary: string;
  accent: string;
  warn: string;
}

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly _mode = signal<ThemeMode>(
    (typeof localStorage !== 'undefined' ? localStorage.getItem('ewmp_theme') : null) as ThemeMode ?? 'light',
  );
  private readonly _customTheme = signal<CustomTheme>({
    primary: '#3f51b5',
    accent: '#ff4081',
    warn: '#f44336',
  });

  readonly mode = this._mode.asReadonly();
  readonly customTheme = this._customTheme.asReadonly();
  readonly isDark = computed(() => this._mode() === 'dark');

  setMode(mode: ThemeMode): void {
    this._mode.set(mode);
    if (typeof document !== 'undefined') {
      document.body.classList.toggle('dark-theme', mode === 'dark');
      document.body.classList.toggle('light-theme', mode === 'light');
    }
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('ewmp_theme', mode);
    }
  }

  toggleDarkMode(): void {
    this.setMode(this._mode() === 'dark' ? 'light' : 'dark');
  }

  setCustomTheme(theme: Partial<CustomTheme>): void {
    this._customTheme.update((current) => ({ ...current, ...theme }));
    this.setMode('custom');
    this.applyCustomCssVariables();
  }

  initTheme(): void {
    this.setMode(this._mode());
    if (this._mode() === 'custom') {
      this.applyCustomCssVariables();
    }
  }

  private applyCustomCssVariables(): void {
    if (typeof document === 'undefined') return;
    const theme = this._customTheme();
    document.documentElement.style.setProperty('--ewmp-primary', theme.primary);
    document.documentElement.style.setProperty('--ewmp-accent', theme.accent);
    document.documentElement.style.setProperty('--ewmp-warn', theme.warn);
  }
}
