import { TestBed } from '@angular/core/testing';

import { ExportPdf } from './export-pdf';

describe('ExportPdf', () => {
  let service: ExportPdf;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ExportPdf);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
