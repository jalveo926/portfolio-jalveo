import { Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { LanguageService } from './language';

const navigationCopy = {
  en: {
    skip: 'Skip to content',
    navigation: 'Main navigation',
    projects: 'Projects',
    about: 'About',
    certifications: 'Certifications',
    services: 'Services',
    contact: 'Contact',
    language: 'Site language',
  },
  es: {
    skip: 'Ir al contenido',
    navigation: 'Navegación principal',
    projects: 'Proyectos',
    about: 'Acerca de mí',
    certifications: 'Certificaciones',
    services: 'Servicios',
    contact: 'Contacto',
    language: 'Idioma del sitio',
  },
} as const;

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly locale = inject(LanguageService);
  protected readonly copy = computed(() => navigationCopy[this.locale.language()]);
}
