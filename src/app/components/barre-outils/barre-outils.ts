import { Component, input, output } from '@angular/core';
import { Theme } from '../../models/theme';

@Component({
  selector: 'app-barre-outils',
  imports: [],
  templateUrl: './barre-outils.html',
  styleUrl: './barre-outils.css',
})
export class BarreOutils {
  theme = input<Theme>('dark');
  exporter = output<void>();
  basculerTheme = output<void>();
}