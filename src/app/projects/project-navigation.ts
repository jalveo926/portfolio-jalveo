import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../language';
import { caseStudies } from './projects.data';
import { projectLabels } from './projects.i18n';

@Component({
  selector: 'app-project-navigation',
  imports: [RouterLink],
  template: `
    @let text = labels();
    <nav class="mt-12 border-t border-accent/20 py-8" [attr.aria-label]="text.moreCaseStudies">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <h2 class="font-display text-3xl">{{ text.exploreMore }}</h2>
        <a class="text-link min-h-11 content-center text-sm font-semibold" routerLink="/projects">
          {{ text.allProjects }}
        </a>
      </div>
      <ul class="mt-4 grid gap-3 sm:grid-cols-2" role="list">
        @for (project of otherProjects(); track project.path) {
          @let copy = language() === 'es' ? project.spanish : project;
          <li>
            <a class="project-card block rounded-xl border border-accent/20 bg-surface/60 px-5 py-4 hover:border-accent/50"
              [routerLink]="project.path">
              <span class="block text-sm text-muted">{{ copy.category }}</span>
              <span class="text-link font-semibold">{{ project.name }}</span>
            </a>
          </li>
        }
      </ul>
    </nav>
  `,
})
export class ProjectNavigation {
  readonly currentPath = input.required<string>();
  protected readonly language = inject(LanguageService).language;
  protected readonly labels = computed(() => projectLabels[this.language()]);
  protected readonly otherProjects = computed(() =>
    caseStudies.filter((project) => project.path !== this.currentPath()),
  );
}
