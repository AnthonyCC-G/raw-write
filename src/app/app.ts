import { Panneau } from './components/panneau/panneau';
import {
  Component, Injector, afterNextRender, computed, inject, signal, viewChildren,
} from '@angular/core';
import { Debordement, Page } from './components/page/page';
import { Menu } from './components/menu/menu';
import { ExportPdf } from './services/export-pdf';
import { Reglages, REGLAGES_PAR_DEFAUT, STYLES } from './models/reglages';
import { Bloc, creerBloc, TypeBloc, TYPES_BLOC } from './models/bloc';
import { BlocVue } from './components/bloc/bloc';
import { repartirEnPages } from './models/pagination';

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
  police = computed(() => STYLES[this.reglages().style].css);
  blocs = signal<Bloc[]>([
  creerBloc('titre-page', 'Chapitre 1'),
  creerBloc('titre', 'Un premier titre'),
  creerBloc('texte', 'Ceci est un paragraphe de texte pour tester l\'affichage.'),
  creerBloc('texte', 'Un deuxième paragraphe, pour voir comment les blocs s\'empilent.'),
  ]);
  blocsRef = viewChildren(BlocVue);
  blocActifId = signal<string | null>(null);
  blocActif = computed(() => this.blocs().find(b => b.id === this.blocActifId()));
  pagesBlocs = computed(() => repartirEnPages(this.blocs()));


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

    private pageDuBloc(id: string): number {
    return this.pagesBlocs().findIndex(page => page.some(b => b.id === id));
  }

  majBloc(id: string, texte: string) {
    const vue = this.blocsRef().find(v => v.bloc().id === id);
    const position = vue?.position() ?? 0;
    const pageAvant = this.pageDuBloc(id);

    this.blocs.update(liste =>
      liste.map(b => (b.id === id ? { ...b, texte } : b)));

    if (this.pageDuBloc(id) !== pageAvant) {
      afterNextRender(
        () => this.blocsRef().find(v => v.bloc().id === id)?.focus(position),
        { injector: this.injector },
      );
    }
  }

  decouperBloc(id: string, position: number) {
    const index = this.blocs().findIndex(b => b.id === id);
      if (index === -1) return;

    const bloc = this.blocs()[index];
    const avant = bloc.texte.slice(0, position);
    const apres = bloc.texte.slice(position);

  this.blocs.update(liste => [
    ...liste.slice(0, index),
      { ...bloc, texte: avant },
      creerBloc('texte', apres, bloc.couleur),
      ...liste.slice(index + 1),
    ]);

  afterNextRender(
    () => this.blocsRef()[index + 1]?.focus(0),
      { injector: this.injector });
  }

    fusionnerBloc(id: string) {
    const index = this.blocs().findIndex(b => b.id === id);
    if (index <= 0) return; // introuvable, ou premier bloc : rien à fusionner

    const precedent = this.blocs()[index - 1];
    const courant = this.blocs()[index];
    const position = precedent.texte.length;
    const max = TYPES_BLOC[precedent.type].max;
      if (max !== null && precedent.texte.length + courant.texte.length > max) return;

    this.blocs.update(liste => [
      ...liste.slice(0, index - 1),
      { ...precedent, texte: precedent.texte + courant.texte },
      ...liste.slice(index + 1),
    ]);

    afterNextRender(
      () => this.blocsRef()[index - 1]?.focus(position),
      { injector: this.injector },
    );
  }

  activerBloc(id: string) {
    this.blocActifId.set(id);
  }

  private modifierBlocActif(partie: Partial<Bloc>) {
  const id = this.blocActifId();
  if (!id) return;
  this.blocs.update(liste =>
    liste.map(b => (b.id === id ? { ...b, ...partie } : b)),
  );
  }

  changerType(type: TypeBloc) {
    this.modifierBlocActif({ type });
  }

  changerCouleur(couleur: string) {
    this.modifierBlocActif({ couleur });
  }


}