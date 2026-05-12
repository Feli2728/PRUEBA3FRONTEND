import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-registro-jugador',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './registro-jugador.html',
  styleUrl: './registro-jugador.css'
})
export class RegistroJugadorComponent implements OnInit {

  nick: string = '';
  juego: string = '';
  nivel: string = '';

  // ARRAY DE JUGADORES
  jugadores: any[] = [];

  ngOnInit(): void {

    const data = localStorage.getItem('jugadores_gamer');

    if (data) {
      this.jugadores = JSON.parse(data);
    }
  }

  enviar(form: any): void {

    if (form.invalid) {
      return;
    }

    const nuevoJugador = {
      nick: this.nick,
      juego: this.juego,
      nivel: this.nivel
    };

    // AGREGAR AL ARRAY
    this.jugadores.push(nuevoJugador);

    // GUARDAR ARRAY EN LOCALSTORAGE
    localStorage.setItem(
      'jugadores_gamer',
      JSON.stringify(this.jugadores)
    );

    // LIMPIAR FORM
    form.resetForm();
  }
}