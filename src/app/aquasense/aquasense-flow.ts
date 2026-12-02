import { Component } from '@angular/core';

@Component({
  selector: 'app-aquasense-flow',
  template: `
    <figure class="rounded-xl bg-mist p-4 sm:p-5">
      <figcaption class="font-semibold text-accent">How a water-level reading moves</figcaption>
      <ol class="mt-4 grid gap-1.5" role="list">
        @for (step of steps; track step.name) {
          @if (!$first) {
            <li class="pl-4 text-sm leading-none text-accent" aria-hidden="true">↓</li>
          }
          <li class="rounded-lg border-l-4 border-accent/50 bg-white/75 px-3 py-2">
            <span class="block text-sm font-semibold text-ink">{{ step.name }}</span>
            <span class="block text-sm leading-snug text-muted">{{ step.description }}</span>
          </li>
        }
      </ol>
    </figure>
  `,
})
export class AquaSenseFlow {
  protected readonly steps = [
    { name: 'Ultrasonic sensors', description: 'Measure distance to the water in each dispenser.' },
    { name: 'ESP32 · MicroPython', description: 'Calculates water level, controls pumps locally, and sends readings over HTTP.' },
    { name: 'FastAPI', description: 'Receives readings and serves current and historical data.' },
    { name: 'PostgreSQL', description: 'Stores the measurement history for both dispensers.' },
    { name: 'React dashboard', description: 'Queries FastAPI for water levels, recent readings, and pump status.' },
  ];
}
