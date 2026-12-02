import { Routes } from '@angular/router';
import { aquaSenseProject, featuredProjects, portfolioProject } from './projects/projects.data';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Jesús Alveo | Backend & Data',
    data: { titleInSpanish: 'Jesús Alveo | Backend y datos' },
    loadComponent: () => import('./home/home').then((page) => page.Home),
  },
  {
    path: 'projects',
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Projects | Jesús Alveo',
        data: { titleInSpanish: 'Proyectos | Jesús Alveo' },
        loadComponent: () => import('./projects/project-catalog').then((page) => page.ProjectCatalog),
      },
      ...[...featuredProjects, portfolioProject].map((project) => ({
        path: project.path.split('/').at(-1),
        title: `${project.name} | Jesús Alveo`,
        data: { project },
        loadComponent: () => import('./projects/project-case').then((page) => page.ProjectCase),
      })),
      {
        path: 'aquasense',
        title: `${aquaSenseProject.name} | Jesús Alveo`,
        loadComponent: () => import('./aquasense/aquasense').then((page) => page.AquaSense),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
