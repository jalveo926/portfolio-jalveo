import { Component, computed, inject } from '@angular/core';
import { LanguageService } from '../language';
import { ProjectGrid } from './project-grid';
import { additionalProjects, caseStudies } from './projects.data';
import { projectLabels } from './projects.i18n';

@Component({
  imports: [ProjectGrid],
  template: `
    @let text = labels();
    <header class="page-enter py-12 sm:pt-16 sm:pb-10">
      <h1 class="font-display text-5xl tracking-tight sm:text-6xl">{{ text.projects }}</h1>
    </header>

    <section class="pb-12" aria-labelledby="case-studies-title">
      <h2 id="case-studies-title" class="mb-5 font-display text-3xl">{{ text.caseStudies }}</h2>
      <app-project-grid [projects]="caseStudies" />
    </section>

    <section class="border-t border-accent/20 py-12" aria-labelledby="more-projects-title">
      <h2 id="more-projects-title" class="mb-5 font-display text-3xl">{{ text.moreProjects }}</h2>
      <app-project-grid [projects]="additionalProjects" />
    </section>
  `,
})
export class ProjectCatalog {
  private readonly language = inject(LanguageService).language;
  protected readonly labels = computed(() => projectLabels[this.language()]);
  protected readonly caseStudies = caseStudies;
  protected readonly additionalProjects = additionalProjects;
}
