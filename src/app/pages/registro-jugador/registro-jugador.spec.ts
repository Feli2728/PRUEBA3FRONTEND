import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistroJugador } from './registro-jugador';

describe('RegistroJugador', () => {
  let component: RegistroJugador;
  let fixture: ComponentFixture<RegistroJugador>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistroJugador],
    }).compileComponents();

    fixture = TestBed.createComponent(RegistroJugador);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
