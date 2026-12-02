import { DOCUMENT, Injectable, effect, inject, signal } from '@angular/core';

export type Language = 'en' | 'es';

const preferenceKey = 'portfolio-language';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly document = inject(DOCUMENT);
  private readonly selectedLanguage = signal<Language>(this.readPreference());
  readonly language = this.selectedLanguage.asReadonly();

  constructor() {
    effect(() => {
      const language = this.language();
      this.document.documentElement.lang = language;
      this.document.querySelector('meta[name="description"]')?.setAttribute(
        'content',
        language === 'es'
          ? 'Portafolio de Jesús Alveo con proyectos de APIs, bases de datos y aplicaciones conectadas a datos reales.'
          : 'Jesús Alveo’s software development portfolio, featuring backend APIs, databases, and real-world data.',
      );
    });
  }

  setLanguage(language: string): void {
    if (language !== 'en' && language !== 'es') {
      return;
    }

    this.selectedLanguage.set(language);
    try {
      this.document.defaultView?.localStorage.setItem(preferenceKey, language);
    } catch {
      // The current page still works when browser storage is blocked.
    }
  }

  private readPreference(): Language {
    try {
      return this.document.defaultView?.localStorage.getItem(preferenceKey) === 'es'
        ? 'es'
        : 'en';
    } catch {
      return 'en';
    }
  }
}
