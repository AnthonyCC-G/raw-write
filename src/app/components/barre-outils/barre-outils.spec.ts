import { TestBed } from '@angular/core/testing';
import { BarreOutils } from './barre-outils';

describe('BarreOutils', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BarreOutils],
    }).compileComponents();
  });

  it("émet l'événement exporter au clic sur le bouton", () => {
    const fixture = TestBed.createComponent(BarreOutils);
    let emissions = 0;
    fixture.componentInstance.exporter.subscribe(() => emissions++);

    (fixture.nativeElement as HTMLElement).querySelector('button')!.click();

    expect(emissions).toBe(1);
  });

    it("émet basculerTheme au clic sur le bouton de thème", () => {
    const fixture = TestBed.createComponent(BarreOutils);
    let emissions = 0;
    fixture.componentInstance.basculerTheme.subscribe(() => emissions++);

    (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>('.bouton-theme')!.click();

    expect(emissions).toBe(1);
  });
});