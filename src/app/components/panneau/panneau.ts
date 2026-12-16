import { Component, model } from '@angular/core';
import { Reglages, STYLES, Style, TAILLES, Taille } from '../../models/reglages';

@Component({
  selector: 'app-panneau',
  imports: [],
  templateUrl: './panneau.html',
  styleUrl: './panneau.css',
})
export class Panneau {
  reglages = model.required<Reglages>();

  styles = (Object.keys(STYLES) as Style[]).map(cle => ({ cle, nom: STYLES[cle].nom }));
  tailles = (Object.keys(TAILLES) as Taille[]).map(cle => ({ cle, nom: TAILLES[cle].nom }));

  modifier(partie: Partial<Reglages>) {
    this.reglages.update(actuel => ({ ...actuel, ...partie }));
  }
}