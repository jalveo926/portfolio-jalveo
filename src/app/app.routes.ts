import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Jesús Alveo | Backend & Data',
    loadComponent: () => import('./home/home').then((page) => page.Home),
  },
  {
    path: 'projects/aquasense',
    title: 'AquaSense | Jesús Alveo',
    loadComponent: () => import('./aquasense/aquasense').then((page) => page.AquaSense),
  },
  { path: '**', redirectTo: '' },
];
