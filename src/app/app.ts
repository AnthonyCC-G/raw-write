import { Panneau } from './components/panneau/panneau';
import {
  Component, Injector, afterNextRender, inject, signal, viewChildren,
} from '@angular/core';
import { Debordement, Page } from './components/page/page';
import { Menu } from './components/menu/menu';
import { ExportPdf } from './services/export-pdf';
import { Reglages, REGLAGES_PAR_DEFAUT } from './models/reglages';
import { Bloc, creerBloc } from './models/bloc';
import { BlocVue } from './components/bloc/bloc';

@Component({
  selector: 'app-root',
  imports: [Page, Menu, Panneau, BlocVue],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private injector = inject(Injector);
  private exportPdf = inject(ExportPdf);
  pagesRef = viewChildren(Page);
  pages = signal<string[]>(['']);
  reglages = signal<Reglages>(REGLAGES_PAR_DEFAUT);
  blocs = signal<Bloc[]>([
  creerBloc('titre-page', 'Chapitre 1'),
  creerBloc('titre', 'Un premier titre'),
  creerBloc('texte', 'Ceci est un paragraphe de texte pour tester l\'affichage.'),
  creerBloc('texte', 'Un deuxième paragraphe, pour voir comment les blocs s\'empilent.'),
]);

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