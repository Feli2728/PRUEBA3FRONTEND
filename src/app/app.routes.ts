import { Routes } from '@angular/router';

import { InicioComponent } from './pages/inicio/inicio';
import { RegistroJugadorComponent } from './pages/registro-jugador/registro-jugador';
import { AboutComponent } from './pages/about/about';

export const routes: Routes = [
  { path: '', component: InicioComponent },
  { path: 'registro', component: RegistroJugadorComponent },
  { path: 'about', component: AboutComponent }
];