import { Injectable } from '@angular/core';
import { jsPDF } from 'jspdf';
import { Style, STYLES } from '../models/reglages';
import { Bloc } from '../models/bloc';
import { INTERLIGNE, TYPOGRAPHIE } from '../models/typographie';

@Injectable({ providedIn: 'root' })
export class ExportPdf {
  construire(pages: Bloc[][], style: Style): jsPDF {
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    const marge = 20;

    const largeur = 210 - 2 * marge;
    const police = STYLES[style].pdf;

    pages.forEach((blocs, i) => {
      if (i > 0) doc.addPage();
      let y = marge;

      for (const bloc of blocs) {
        const t = TYPOGRAPHIE[bloc.type];
        const taille = (t.pt * 25.4) / 72;
        const hauteurLigne = taille * INTERLIGNE;

        y += t.margeHauteEm * taille;

        doc.setFont(police, t.gras ? 'bold' : 'normal');
        doc.setFontSize(t.pt);
        doc.setTextColor(bloc.couleur);

        const lignes = doc.splitTextToSize(bloc.texte, largeur);
        doc.text(lignes, marge, y, { baseline: 'top', lineHeightFactor: INTERLIGNE });
        y += Math.max(1, lignes.length) * hauteurLigne;
      }
    });

    return doc;
  }

  exporter(pages: Bloc[][], style: Style) {
    this.construire(pages, style).save('raw-write.pdf');
  }
}
