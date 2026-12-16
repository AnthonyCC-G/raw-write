import { Panneau } from './components/panneau/panneau';
import {
  Component, Injector, afterNextRender, inject, signal, viewChildren,
} from '@angular/core';
import { Debordement, Page } from './components/page/page';
import { Menu } from './components/menu/menu';
import { ExportPdf } from './services/export-pdf';
import { Reglages, REGLAGES_PAR_DEFAUT } from './models/reglages';

@Component({
  selector: 'app-root',
  imports: [Page, Menu, Panneau],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private injector = inject(Injector);
  private exportPdf = inject(ExportPdf);
  pagesRef = viewChildren(Page);
  pages = signal<string[]>(['']);
  reglages = signal<Reglages>(REGLAGES_PAR_DEFAUT);

  majTexte(index: number, texte: string) {
    this.pages.update(liste => liste.map((t, i) => (i === index ? texte : t)));
  }

  gererDebordement(index: number, { reste, suivreCurseur }: Debordement) {
    this.pages.update(liste => {
      const copie = [...liste];
      if (index + 1 >= copie.length) {
        copie.push(reste);
      } else {
        copie[index + 1] = reste + ' ' + copie[index + 1];
      }
      return copie;
    });

    if (suivreCurseur) {
      afterNextRender(
        () => this.pagesRef()[index + 1]?.focus(reste.length),
        { injector: this.injector },
      );
    }
  }

  exporterPdf() {
    this.exportPdf.exporter(this.pages(), this.reglages());
  }
}