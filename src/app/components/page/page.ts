import {
  Component, ElementRef, afterRenderEffect, computed, input, model, output, viewChild,
} from '@angular/core';
import { Reglages, STYLES, TAILLES } from '../../models/reglages';

export interface Debordement {
  reste: string;
  suivreCurseur: boolean;
}

@Component({
  selector: 'app-page',
  imports: [],
  templateUrl: './page.html',
  styleUrl: './page.css',
})
export class Page {
  texte = model('');
  debordement = output<Debordement>();
  zone = viewChild.required<ElementRef<HTMLTextAreaElement>>('zone');
  reglages = input.required<Reglages>();
  police = computed(() => STYLES[this.reglages().style].css);
  taillePt = computed(() => TAILLES[this.reglages().taille].pt);

  constructor() {
    // S'exécute après l'affichage, à chaque changement du texte
    afterRenderEffect(() => {
      this.texte();
      this.reglages();
      this.verifier();
    });
  }

  surSaisie(valeur: string) {
    this.texte.set(valeur);
  }

  focus(position: number) {
    const el = this.zone().nativeElement;
    el.focus();
    el.setSelectionRange(position, position);
  }

  private verifier() {
    const el = this.zone().nativeElement;
    if (el.scrollHeight <= el.clientHeight) return;

    // L'utilisateur est-il en train de taper à la fin de cette page ?
    const suivreCurseur =
      document.activeElement === el && el.selectionStart === el.value.length;

    let contenu = el.value;
    let reste = '';

    while (el.scrollHeight > el.clientHeight && contenu.length > 0) {
      let coupure = contenu.search(/\s\S*$/);
      if (coupure <= 0) coupure = contenu.length - 1;
      reste = contenu.slice(coupure) + reste;
      contenu = contenu.slice(0, coupure);
      el.value = contenu;
    }

    this.texte.set(contenu);
    this.debordement.emit({ reste: reste.trimStart(), suivreCurseur });
  }
}