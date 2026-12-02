import { Injectable, effect, inject, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { PRIMARY_OUTLET, RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { LanguageService } from './language';

@Injectable()
export class PortfolioTitle extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly language = inject(LanguageService).language;
  private readonly routeTitles = signal({ en: 'Jesús Alveo', es: 'Jesús Alveo' });

  constructor() {
    super();
    effect(() => this.title.setTitle(this.routeTitles()[this.language()]));
  }

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const english = this.buildTitle(snapshot) ?? 'Jesús Alveo';
    let route = snapshot.root;
    let child = route.children.find(({ outlet }) => outlet === PRIMARY_OUTLET);
    while (child) {
      route = child;
      child = route.children.find(({ outlet }) => outlet === PRIMARY_OUTLET);
    }
    const spanish = route.data['titleInSpanish'];
    this.routeTitles.set({ en: english, es: typeof spanish === 'string' ? spanish : english });
  }
}
