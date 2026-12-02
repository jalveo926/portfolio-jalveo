import { DOCUMENT, DestroyRef, Injectable, computed, effect, inject, signal } from '@angular/core';

type Theme = 'light' | 'dark';

const preferenceKey = 'portfolio-theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly window = this.document.defaultView;
  private readonly system = this.window?.matchMedia?.('(prefers-color-scheme: dark)');
  private readonly systemTheme = signal<Theme>(this.system?.matches ? 'dark' : 'light');
  private readonly preference = signal<Theme | null>(this.readPreference());
  readonly activeTheme = computed(() => this.preference() ?? this.systemTheme());

  constructor() {
    const onSystemChange = (event: MediaQueryListEvent) => {
      this.systemTheme.set(event.matches ? 'dark' : 'light');
    };
    this.system?.addEventListener('change', onSystemChange);
    inject(DestroyRef).onDestroy(() => this.system?.removeEventListener('change', onSystemChange));

    effect(() => {
      const preference = this.preference();
      if (preference) {
        this.document.documentElement.setAttribute('data-theme', preference);
      } else {
        this.document.documentElement.removeAttribute('data-theme');
      }
    });
  }

  toggle(): void {
    const next = this.activeTheme() === 'dark' ? 'light' : 'dark';
    this.preference.set(next);
    try {
      this.window?.localStorage.setItem(preferenceKey, next);
    } catch {
      // The toggle still works in the current session when storage is blocked.
    }
  }

  private readPreference(): Theme | null {
    try {
      const stored = this.window?.localStorage.getItem(preferenceKey);
      return stored === 'dark' || stored === 'light' ? stored : null;
    } catch {
      return null;
    }
  }
}
