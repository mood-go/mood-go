import { computed, DOCUMENT, effect, inject, Service, signal } from '@angular/core';
type Theme = 'dark' | 'light' | 'system';

function isTheme(value: unknown): value is Theme {
  return value === 'light' || value === 'dark' || value === 'system';
}

const STORAGE_KEY = 'moodgo-theme';

@Service()
export class ThemeService {
  private readonly document = inject(DOCUMENT);

  readonly themeState = signal<Theme>(this.readStoredTheme());

  readonly isDark = computed(() => {
    const theme = this.themeState();
    if (theme === 'system') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return theme === 'dark';
  });

  constructor() {
    effect(() => {
      const theme = this.themeState();
      localStorage.setItem(STORAGE_KEY, theme);
      if (theme === 'system') {
        this.document.documentElement.removeAttribute('data-theme');
      } else {
        this.document.documentElement.setAttribute('data-theme', theme);
      }
    });
  }

  toggle() {
    this.themeState.set(this.isDark() ? 'light' : 'dark');
  }

  private readStoredTheme(): Theme {
    const storedTheme = localStorage.getItem(STORAGE_KEY);
    return isTheme(storedTheme) ? storedTheme : 'system';
  }
}
