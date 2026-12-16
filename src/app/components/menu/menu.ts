import { Component, output, signal } from '@angular/core';

@Component({
  selector: 'app-menu',
  imports: [],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu {
  ouvert = signal(false);
  exporter = output<void>();

  basculer() {
    this.ouvert.update((valeur) => !valeur);
  }

  surExport() {
    this.ouvert.set(false);
    this.exporter.emit();
  }
}
