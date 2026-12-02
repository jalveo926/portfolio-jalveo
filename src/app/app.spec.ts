import { TestBed } from '@angular/core/testing';
import { Router, TitleStrategy, provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app.routes';
import { PortfolioTitle } from './portfolio-title';

describe('App', () => {
  beforeEach(async () => {
    localStorage.removeItem('portfolio-language');
    localStorage.removeItem('portfolio-theme');
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter(routes, withComponentInputBinding()),
        { provide: TitleStrategy, useClass: PortfolioTitle },
      ],
    }).compileComponents();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    localStorage.removeItem('portfolio-theme');
    document.documentElement.removeAttribute('data-theme');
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

  it('prioritizes WalletHub and CheckIN and provides working routes to the next case and catalog', async () => {
    const harness = await RouterTestingHarness.create('/');
    const featured = harness.routeNativeElement?.querySelectorAll('#projects h3');
    expect(Array.from(featured ?? [], (heading) => heading.textContent?.trim())).toEqual([
      'WalletHub',
      'CheckIN',
    ]);

    await harness.navigateByUrl('/projects/wallethub');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain('WalletHub');
    const nextCase = harness.routeNativeElement?.querySelector<HTMLAnchorElement>(
      'nav a[href="/projects/checkin"]',
    );
    expect(nextCase).toBeTruthy();
    nextCase?.click();
    await harness.fixture.whenStable();
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain('CheckIN');

    const allProjects = harness.routeNativeElement?.querySelector<HTMLAnchorElement>(
      'header a[href="/projects"]',
    );
    expect(allProjects).toBeTruthy();
    allProjects?.click();
    await harness.fixture.whenStable();
    const projects = harness.routeNativeElement?.querySelectorAll('app-project-grid h3');
    expect(Array.from(projects ?? [], (heading) => heading.textContent?.trim())).toEqual([
      'WalletHub',
      'CheckIN',
      'AquaSense',
      'Portfolio',
      'Weather API',
      '.NET Authentication Starter',
    ]);

    await harness.navigateByUrl('/projects/portfolio');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain('Portfolio');
  });

  it('keeps the selected language across pages and links both certificates', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    const page = fixture.nativeElement as HTMLElement;

    await router.navigateByUrl('/projects/checkin');
    await fixture.whenStable();
    const selector = page.querySelector<HTMLSelectElement>('select')!;
    selector.value = 'es';
    selector.dispatchEvent(new Event('change'));
    await fixture.whenStable();

    expect(page.textContent).toContain('Cómo funciona');
    expect(router.url).toBe('/projects/checkin');
    expect(document.documentElement.lang).toBe('es');
    expect(localStorage.getItem('portfolio-language')).toBe('es');

    await router.navigateByUrl('/projects');
    await fixture.whenStable();
    expect(document.title).toBe('Proyectos | Jesús Alveo');
    expect(page.querySelector('h1')?.textContent).toBe('Proyectos');

    await router.navigateByUrl('/');
    await fixture.whenStable();
    const certificates = page.querySelector('#certifications');
    expect(certificates?.querySelector('h3')?.textContent).toContain('Ciberseguridad de Google');
    const credentialLinks = [...(certificates?.querySelectorAll('a') ?? [])].map((link) => link.href);
    expect(credentialLinks).toEqual([
      'https://www.coursera.org/account/accomplishments/specialization/YOBMZW72NRO7',
      'https://www.udemy.com/certificate/UC-87cf9a24-1e78-4602-bd44-2258a9758a64/',
    ]);
    const portfolioStack = page.querySelector('[aria-labelledby="portfolio-stack-title"]');
    expect(portfolioStack?.textContent).toContain('Tecnologías de este portafolio');
    expect(portfolioStack?.textContent).toContain('Tailwind CSS');
    expect(portfolioStack?.querySelector('a')?.getAttribute('href')).toBe('/projects/portfolio');
  });

  it('follows system theme changes until the visitor switches themes manually', async () => {
    const media = Object.assign(new EventTarget(), { matches: true });
    vi.stubGlobal('matchMedia', () => media);
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();

    const button = (fixture.nativeElement as HTMLElement).querySelector('button')!;
    expect(button.getAttribute('aria-label')).toBe('Switch to light mode');
    expect(button.querySelector('circle')).toBeTruthy();
    expect(document.documentElement.hasAttribute('data-theme')).toBe(false);

    media.dispatchEvent(Object.assign(new Event('change'), { matches: false }));
    await fixture.whenStable();
    expect(button.getAttribute('aria-label')).toBe('Switch to dark mode');
    expect(button.querySelector('circle')).toBeNull();

    button.click();
    await fixture.whenStable();
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(localStorage.getItem('portfolio-theme')).toBe('dark');
    expect(button.querySelector('circle')).toBeTruthy();

    button.click();
    await fixture.whenStable();
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(localStorage.getItem('portfolio-theme')).toBe('light');
    expect(button.querySelector('circle')).toBeNull();
  });
});
