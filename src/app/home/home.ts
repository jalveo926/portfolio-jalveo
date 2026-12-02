import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../language';
import { ProjectGrid } from '../projects/project-grid';
import { featuredProjects, portfolioProject } from '../projects/projects.data';

const homeCopy = {
  en: {
    greeting: 'Hi, I’m Jesús Alveo.',
    headline: 'I build backend APIs and work with data.',
    introduction: 'I’m a Software Development and Management student at the Technological University of Panama. My projects involve building APIs, working with databases, and connecting applications to real-world data. I’m currently exploring data analysis with Python.',
    viewProjects: 'View projects',
    viewGitHub: 'View GitHub',
    featured: 'Featured projects',
    allProjects: 'All projects',
    explore: 'Explore',
    aquaSense: 'an ESP32 and FastAPI case study on water-level monitoring.',
    about: 'About',
    portfolioStack: 'Technologies used on this site',
    viewPortfolio: 'View this portfolio as a project',
    biography: 'I study Software Development and Management at the Technological University of Panama (UTP) and have experience at the Panama Canal Authority (ACP).',
    contact: 'Contact',
    downloadCv: 'Download CV',
    servicesTitle: 'Services',
    services: [
      { title: 'Backend APIs', description: 'Design REST endpoints and connect applications to databases or external services.' },
      { title: 'Dashboards and reports', description: 'Turn application data into charts and downloadable reports.' },
      { title: 'Workflow automation', description: 'Build Python tools for repetitive tasks such as extracting text from forms and exporting structured results.' },
    ],
    certifications: 'Certifications',
    cybersecurityTitle: 'Google Cybersecurity Professional Certificate',
    cybersecurityDate: 'January 2025',
    cybersecurityDescription: 'Training in network security, threat detection, and incident response, with hands-on work in Linux, SQL, and Python.',
    courseraCredential: 'View credential on Coursera',
    dockerTitle: 'Ultimate Docker: A Guide from Zero to Deployments',
    dockerDate: 'January 2026',
    dockerDescription: 'Docker training from container fundamentals to deployment.',
    udemyCredential: 'View certificate on Udemy',
  },
  es: {
    greeting: 'Hola, soy Jesús Alveo.',
    headline: 'Desarrollo APIs de backend y trabajo con datos.',
    introduction: 'Estudio Desarrollo y Gestión de Software en la Universidad Tecnológica de Panamá. En mis proyectos desarrollo APIs, trabajo con bases de datos y conecto aplicaciones a datos del mundo real. Actualmente estoy explorando el análisis de datos con Python.',
    viewProjects: 'Ver proyectos',
    viewGitHub: 'Ver GitHub',
    featured: 'Proyectos destacados',
    allProjects: 'Todos los proyectos',
    explore: 'Explora',
    aquaSense: 'un caso de estudio sobre monitoreo del nivel de agua con ESP32 y FastAPI.',
    about: 'Acerca de mí',
    portfolioStack: 'Tecnologías de este portafolio',
    viewPortfolio: 'Ver este portafolio como proyecto',
    biography: 'Estudio Desarrollo y Gestión de Software en la Universidad Tecnológica de Panamá (UTP) y tengo experiencia en la Autoridad del Canal de Panamá (ACP).',
    contact: 'Contacto',
    downloadCv: 'Descargar CV',
    servicesTitle: 'Servicios',
    services: [
      { title: 'APIs de backend', description: 'Diseño endpoints REST y conecto aplicaciones con bases de datos o servicios externos.' },
      { title: 'Paneles e informes', description: 'Convierto los datos de una aplicación en gráficos e informes descargables.' },
      {title: 'Análisis de datos', description: 'Exploro y analizo datos con Python, incluyendo limpieza, visualización y modelado que representen patrones de impacto para la toma de decisiones.'},
      { title: 'Automatización de tareas', description: 'Desarrollo herramientas en Python para tareas repetitivas, como extraer texto de formularios y exportar los resultados.' },
    ],
    certifications: 'Certificaciones',
    cybersecurityTitle: 'Certificación Profesional en Ciberseguridad de Google',
    cybersecurityDate: 'Enero de 2025',
    cybersecurityDescription: 'Formación en seguridad de redes, detección de amenazas y respuesta a incidentes, con ejercicios prácticos en Linux, SQL y Python.',
    courseraCredential: 'Ver credencial en Coursera',
    dockerTitle: 'Ultimate Docker: Guía de Cero hasta Despliegues',
    dockerDate: 'Enero de 2026',
    dockerDescription: 'Formación en Docker desde los fundamentos de los contenedores hasta el despliegue.',
    udemyCredential: 'Ver certificado en Udemy',
  },
} as const;

@Component({
  imports: [RouterLink, ProjectGrid],
  templateUrl: './home.html',
})
export class Home {
  private readonly language = inject(LanguageService).language;
  protected readonly copy = computed(() => homeCopy[this.language()]);
  protected readonly featuredProjects = featuredProjects;
  protected readonly portfolio = portfolioProject;
}
