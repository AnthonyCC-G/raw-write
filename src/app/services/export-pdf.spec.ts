import { TestBed } from '@angular/core/testing';

import { ExportPdf } from './export-pdf';
import { creerBloc } from '../models/bloc';
import { LIGNES_PAR_PAGE, repartirEnPages } from '../models/pagination';

describe('ExportPdf', () => {
  let service: ExportPdf;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ExportPdf);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it("produit une page de PDF par feuille de l'appli", async () => {
    const blocs = Array.from({ length: LIGNES_PAR_PAGE + 5 }, () =>
      creerBloc('texte', 'Une ligne.'),
    );
    const pages = repartirEnPages(blocs);
    expect(pages.length).toBe(2);

    const doc = await service.construire(pages, 'classique');
    expect(doc.getNumberOfPages()).toBe(pages.length);
  });

  it('accepte un document vide', async () => {
    const doc = await service.construire(repartirEnPages([]), 'moderne');
    expect(doc.getNumberOfPages()).toBe(1);
  });
});
