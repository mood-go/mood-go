import { Service, signal } from '@angular/core';
type Theme = 'dark' | 'light' | 'system';

@Service()
export class ThemeService {
  isTheme(value: unknown): value is Theme {
    return (
      (typeof value === 'string' && value !== null && value === 'light') ||
      value === 'dark' ||
      value === 'system'
    );
  }
  userTheme = localStorage.getItem('moodgo-theme');
  readonly themeState = signal<Theme>(this.isTheme(this.userTheme) ? this.userTheme : 'system');

  change(theme: string) {
    if (this.isTheme(theme)) {
      this.themeState.set(theme);
      localStorage.setItem('moodgo-theme', this.themeState());
    }
  }
}
