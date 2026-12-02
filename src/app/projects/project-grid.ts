import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../language';
import { Project } from './projects.data';
import { projectLabels } from './projects.i18n';

@Component({
  selector: 'app-project-grid',
  imports: [RouterLink],
  templateUrl: './project-grid.html',
})
export class ProjectGrid {
  readonly projects = input.required<readonly Project[]>();
  protected readonly language = inject(LanguageService).language;
  protected readonly labels = computed(() => projectLabels[this.language()]);
}
