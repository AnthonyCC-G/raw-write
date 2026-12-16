import { Component, output } from '@angular/core';

@Component({
  selector: 'app-barre-outils',
  imports: [],
  templateUrl: './barre-outils.html',
  styleUrl: './barre-outils.css',
})
export class BarreOutils {
  exporter = output<void>();
}