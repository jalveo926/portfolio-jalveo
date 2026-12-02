import { Component, computed, inject } from '@angular/core';
import { LanguageService } from '../language';

const copy = {
  en: {
    caption: 'How a water-level reading moves',
    steps: [
      { name: 'Ultrasonic sensors', description: 'Measure distance to the water in each dispenser.' },
      {
        name: 'ESP32 · MicroPython',
        description: 'Calculates water level, controls pumps locally, and sends readings over HTTP.',
      },
      { name: 'FastAPI', description: 'Receives readings and serves current and historical data.' },
      { name: 'PostgreSQL', description: 'Stores the measurement history for both dispensers.' },
      { name: 'React dashboard', description: 'Queries FastAPI for water levels, recent readings, and pump status.' },
    ],
  },
  es: {
    caption: 'El recorrido de una lectura del nivel de agua',
    steps: [
      { name: 'Sensores ultrasónicos', description: 'Miden la distancia hasta el agua en cada bebedero.' },
      {
        name: 'ESP32 · MicroPython',
        description: 'Calcula el nivel de agua, controla las bombas localmente y envía las lecturas por HTTP.',
      },
      { name: 'FastAPI', description: 'Recibe las lecturas y permite consultar datos actuales e históricos.' },
      { name: 'PostgreSQL', description: 'Guarda el historial de mediciones de ambos bebederos.' },
      { name: 'Panel de React', description: 'Consulta FastAPI para mostrar niveles de agua, lecturas recientes y el estado de las bombas.' },
    ],
  },
};

@Component({
  selector: 'app-aquasense-flow',
  template: `
    @let text = copy();

    <figure class="rounded-xl bg-mist p-4 sm:p-5">
      <figcaption class="font-semibold text-accent">{{ text.caption }}</figcaption>
      <ol class="mt-4 grid gap-1.5" role="list">
        @for (step of text.steps; track $index) {
          @if (!$first) {
            <li class="pl-4 text-sm leading-none text-accent" aria-hidden="true">↓</li>
          }
          <li class="rounded-lg border-l-4 border-accent/50 bg-surface/75 px-3 py-2">
            <span class="block text-sm font-semibold text-ink">{{ step.name }}</span>
            <span class="block text-sm leading-snug text-muted">{{ step.description }}</span>
          </li>
        }
      </ol>
    </figure>
  `,
})
export class AquaSenseFlow {
  private readonly language = inject(LanguageService);

  protected readonly copy = computed(() => copy[this.language.language()]);
}
