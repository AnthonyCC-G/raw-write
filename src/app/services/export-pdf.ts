import { Injectable } from '@angular/core';
import { jsPDF } from 'jspdf';
import { Reglages, STYLES, TAILLES } from '../models/reglages';

@Injectable({ providedIn: 'root' })
export class ExportPdf {
  exporter(pages: string[], reglages: Reglages) {
    // On ignore les pages vides à la fin
    const liste = [...pages];
    while (liste.length > 1 && !liste[liste.length - 1].trim()) {
      liste.pop();
    }

    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    const marge = 20;
    const largeur = 210 - 2 * marge;

    doc.setFont(STYLES[reglages.style].pdf, 'normal');
    doc.setFontSize(TAILLES[reglages.taille].pt);
    doc.setTextColor(reglages.couleur);

    liste.forEach((texte, i) => {
      if (i > 0) doc.addPage();
      const lignes = doc.splitTextToSize(texte, largeur);
      doc.text(lignes, marge, marge, { baseline: 'top', lineHeightFactor: 1.5 });
    });

    doc.save('raw-write.pdf');
  }
}