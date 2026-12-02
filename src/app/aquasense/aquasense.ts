import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AquaSenseFlow } from './aquasense-flow';
import { ProjectNavigation } from '../projects/project-navigation';
import { aquaSenseProject } from '../projects/projects.data';
import { LanguageService } from '../language';

const copy = {
  en: {
    allProjects: 'All projects',
    category: 'IoT monitoring',
    subtitle: 'Water-level monitoring with ESP32 and FastAPI',
    summary:
      'AquaSense monitors two water dispensers and shows their current water levels, recent readings, and pump status in a dashboard.',
    viewSource: 'View source',
    dashboardAlt: 'AquaSense dashboard with two dispenser cards, a history chart, and pump status',
    dashboardCaption:
      'The dashboard shows an earlier reading for Dispenser 1, while Dispenser 2 is waiting for its first reading. The selected history range has no readings.',
    problemTitle: 'The problem',
    problem:
      'The system needed to track water levels in two dispensers, control their pumps locally, and keep a history of readings for later review.',
    architectureTitle: 'How it works',
    architecture:
      'An ESP32 running MicroPython reads two ultrasonic sensors and controls the pumps through relays. It sends measurements over HTTP to FastAPI, which stores them in PostgreSQL. The React dashboard queries FastAPI for current levels, historical readings, and pump status.',
    decisionTitle: 'Technical decision',
    decision:
      'Pump control runs on the ESP32. FastAPI handles storing and retrieving measurements so the dashboard can show the latest reading and how the water level changed over time. Each measurement records the sensor ID, distance, water-level percentage, and pump state.',
    contributionTitle: 'My contribution',
    contribution:
      'I built the React dashboard for AquaSense, including the water-level cards, historical charts, and pump status displays. I also contributed to the MicroPython logic that handles sensor readings on the ESP32, using Thonny, and helped plan and assemble the physical prototype.',
    prototypeAlt: 'Hands assembling the prototype with tubing, wires, and a relay module',
    prototypeCaption: 'The first prototype test setup, with water tubing, wiring, and the relay module.',
  },
  es: {
    allProjects: 'Todos los proyectos',
    category: 'Monitoreo IoT',
    subtitle: 'Monitoreo del nivel de agua con ESP32 y FastAPI',
    summary:
      'AquaSense monitorea dos bebederos y muestra sus niveles de agua, lecturas recientes y el estado de las bombas en un panel.',
    viewSource: 'Ver código fuente',
    dashboardAlt: 'Panel de AquaSense con tarjetas de dos bebederos, una gráfica del historial y el estado de las bombas',
    dashboardCaption:
      'El panel muestra una lectura anterior del bebedero 1. El bebedero 2 espera su primera lectura y el rango seleccionado no contiene datos.',
    problemTitle: 'El problema',
    problem:
      'El sistema debía medir el nivel de agua de dos bebederos, controlar sus bombas localmente y conservar un historial de lecturas para consultarlo más adelante.',
    architectureTitle: 'Cómo funciona',
    architecture:
      'Un ESP32 con MicroPython lee dos sensores ultrasónicos y controla las bombas mediante relés. Envía las mediciones por HTTP a FastAPI, que las guarda en PostgreSQL. El panel de React consulta FastAPI para mostrar los niveles actuales, el historial y el estado de las bombas.',
    decisionTitle: 'Decisión técnica',
    decision:
      'El ESP32 controla las bombas. FastAPI guarda y recupera las mediciones para que el panel muestre la lectura más reciente y cómo cambió el nivel de agua con el tiempo. Cada medición registra el ID del sensor, la distancia, el porcentaje del nivel de agua y el estado de la bomba.',
    contributionTitle: 'Mi contribución',
    contribution:
      'Creé el panel de AquaSense en React, incluidas las tarjetas de nivel de agua, las gráficas del historial y los indicadores del estado de las bombas. También colaboré en la lógica de MicroPython para manejar las lecturas de los sensores en el ESP32 usando Thonny, y ayudé a planear y armar el prototipo físico.',
    prototypeAlt: 'Manos armando el prototipo con tubos, cables y un módulo de relés',
    prototypeCaption: 'Montaje de la primera prueba del prototipo, con tubos de agua, cableado y un módulo de relés.',
  },
};

@Component({
  imports: [RouterLink, AquaSenseFlow, ProjectNavigation],
  templateUrl: './aquasense.html',
})
export class AquaSense {
  private readonly language = inject(LanguageService);

  protected readonly project = aquaSenseProject;
  protected readonly copy = computed(() => copy[this.language.language()]);
}
