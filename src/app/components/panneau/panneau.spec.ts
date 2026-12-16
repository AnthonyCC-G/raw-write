import { ComponentFixture, TestBed } from '@angular/core/testing';
import { REGLAGES_PAR_DEFAUT } from '../../models/reglages';

import { Panneau } from './panneau';

describe('Panneau', () => {
  let component: Panneau;
  let fixture: ComponentFixture<Panneau>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Panneau],
    }).compileComponents();

    fixture = TestBed.createComponent(Panneau);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('reglages', REGLAGES_PAR_DEFAUT);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
