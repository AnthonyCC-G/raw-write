import { Injectable } from '@angular/core';
import type { jsPDF } from 'jspdf';
import { Style, STYLES } from '../models/reglages';
import { Bloc } from '../models/bloc';
import { INTERLIGNE, TYPOGRAPHIE } from '../models/typographie';

@Injectable({ providedIn: 'root' })
export class ExportPdf {
    async construire(pages: Bloc[][], style: Style): Promise<jsPDF> {
    const { jsPDF: JsPdf } = await import('jspdf');
    const doc = new JsPdf({ unit: 'mm', format: 'a4' });
    const marge = 20;
    // Décalage du texte à l'écran : bordure 3 px + marge intérieure 8 px, convertis en mm
    const decalage = (11 * 25.4) / 96;
    const largeur = 210 - 2 * marge - decalage;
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
        doc.text(lignes, marge + decalage, y, {
          baseline: 'top',
          lineHeightFactor: INTERLIGNE,
        });
        y += Math.max(1, lignes.length) * hauteurLigne;
      }
    });

    return doc;
  }

  async exporter(pages: Bloc[][], style: Style) {
    const doc = await this.construire(pages, style);
    doc.save('raw-write.pdf');
  }
}