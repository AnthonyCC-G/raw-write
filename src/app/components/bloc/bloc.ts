import {
  Component,
  ElementRef,
  afterRenderEffect,
  computed,
  input,
  output,
  viewChild,
} from '@angular/core';
import { Bloc, TYPES_BLOC } from '../../models/bloc';

@Component({
  selector: 'app-bloc',
  templateUrl: './bloc.html',
  styleUrl: './bloc.css',
})
export class BlocVue {
  bloc = input.required<Bloc>();
  actif = input(false);
  texteChange = output<string>();
  decouper = output<number>();
  fusionner = output<void>();
  active = output<void>();
  zone = viewChild.required<ElementRef<HTMLTextAreaElement>>('zone');

  constructor() {
    afterRenderEffect(() => {
      this.bloc().texte;
      this.bloc().type; // relance aussi le calcul quand le type (donc la taille) change
      const el = this.zone().nativeElement;
      el.style.height = 'auto';
      el.style.height = el.scrollHeight + 'px';
    });
  }

  surSaisie(event: Event) {
    this.texteChange.emit((event.target as HTMLTextAreaElement).value);
  }

  surTouche(event: KeyboardEvent) {
    const el = this.zone().nativeElement;

    if (event.key === 'Enter') {
      event.preventDefault();
      this.decouper.emit(el.selectionStart);
    }

    if (event.key === 'Backspace' && el.selectionStart === 0 && el.selectionEnd === 0) {
      event.preventDefault();
      this.fusionner.emit();
    }
  }

  focus(position: number) {
    const el = this.zone().nativeElement;
    el.focus();
    el.setSelectionRange(position, position);
  }

  position(): number {
    return this.zone().nativeElement.selectionStart;
  }

  maxCaracteres = computed(() => TYPES_BLOC[this.bloc().type].max);

  limiteAtteinte = computed(() => {
    const max = this.maxCaracteres();
    return max !== null && this.bloc().texte.length >= max;
  });
}
