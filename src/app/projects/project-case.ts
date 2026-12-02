import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../language';
import { ProjectNavigation } from './project-navigation';
import { ProjectCase as ProjectCaseContent } from './projects.data';
import { projectLabels } from './projects.i18n';

@Component({
  imports: [RouterLink, ProjectNavigation],
  templateUrl: './project-case.html',
})
export class ProjectCase {
  readonly project = input.required<ProjectCaseContent>();
  private readonly language = inject(LanguageService).language;
  protected readonly labels = computed(() => projectLabels[this.language()]);
  protected readonly content = computed(() =>
    this.language() === 'es' ? this.project().spanish : this.project(),
  );
}
