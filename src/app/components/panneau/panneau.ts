import { Component, input, model, output } from '@angular/core';
import { Reglages, STYLES, Style } from '../../models/reglages';
import { Bloc, COULEUR_PAR_DEFAUT, TYPES_BLOC, TypeBloc } from '../../models/bloc';

@Component({
  selector: 'app-panneau',
  imports: [],
  templateUrl: './panneau.html',
  styleUrl: './panneau.css',
})
export class Panneau {
  reglages = model.required<Reglages>();
  blocActif = input<Bloc | undefined>();
  typeChange = output<TypeBloc>();
  couleurChange = output<string>();

  couleurDefaut = COULEUR_PAR_DEFAUT;
  styles = (Object.keys(STYLES) as Style[]).map((cle) => ({ cle, nom: STYLES[cle].nom }));
  types = (Object.keys(TYPES_BLOC) as TypeBloc[]).map((cle) => ({ cle, nom: TYPES_BLOC[cle].nom }));

  modifier(partie: Partial<Reglages>) {
    this.reglages.update((actuel) => ({ ...actuel, ...partie }));
  }

  tropLong(type: TypeBloc): boolean {
    const bloc = this.blocActif();
    const max = TYPES_BLOC[type].max;
    return !!bloc && max !== null && bloc.texte.length > max;
  }
}
