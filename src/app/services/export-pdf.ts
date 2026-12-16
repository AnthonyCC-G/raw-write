import { Injectable } from '@angular/core';
import { jsPDF } from 'jspdf';

@Injectable({ providedIn: 'root' })
export class ExportPdf {
  exporter(pages: string[]) {
    // On ignore les pages vides à la fin
    const liste = [...pages];
    while (liste.length > 1 && !liste[liste.length - 1].trim()) {
      liste.pop();
    }

    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    const marge = 20;
    const largeur = 210 - 2 * marge;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(12);

    liste.forEach((texte, i) => {
      if (i > 0) doc.addPage();
      const lignes = doc.splitTextToSize(texte, largeur);
      doc.text(lignes, marge, marge, { baseline: 'top', lineHeightFactor: 1.5 });
    });

    doc.save('raw-write.pdf');
  }
}