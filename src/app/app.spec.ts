import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('renders the home page and the AquaSense case study', async () => {
    const harness = await RouterTestingHarness.create('/');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain('Jesús Alveo');

    await harness.navigateByUrl('/projects/aquasense');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain('AquaSense');
    expect(harness.routeNativeElement?.textContent).toContain('I built the React dashboard for AquaSense');
  });
});
