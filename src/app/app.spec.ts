import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });
  afterEach(() => {
    localStorage.removeItem('rawwrite-theme');
    delete document.documentElement.dataset['theme'];
  });

  it('bascule le thème et l’applique sur la racine', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const avant = document.documentElement.dataset['theme'];

    fixture.componentInstance.basculerTheme();
    await fixture.whenStable();

    expect(document.documentElement.dataset['theme']).not.toBe(avant);
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('affiche les blocs de départ sur une feuille', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('.feuille').length).toBe(1);
    expect(compiled.querySelectorAll('app-bloc').length).toBe(4);
  });
});
