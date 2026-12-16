import { Component, input } from '@angular/core';
import { Bloc } from '../../models/bloc';

@Component({
  selector: 'app-bloc',
  templateUrl: './bloc.html',
  styleUrl: './bloc.css',
})
export class BlocVue {
  bloc = input.required<Bloc>();
}