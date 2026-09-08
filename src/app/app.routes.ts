import { Routes } from '@angular/router';
import { RegistrazioneClienteComponent } from './cliente/registrazione-cliente/registrazione-cliente.component';
import { DashboardClienteComponent } from './cliente/dashboard-cliente/dashboard-cliente.component';
import { PrenotazioneClienteComponent } from './cliente/prenotazione-cliente/prenotazione-cliente.component';
import { LoginComponent } from './login/login.component';
import { DashboardChirurgoComponent } from './chirurgo/dashboard-chirurgo/dashboard-chirurgo.component';
import { chirurgoGuard } from './guards/chirurgo.guard';
import { HomeComponent } from './cliente/home/home.component';
import { GestioniSediComponent } from './chirurgo/gestioni-sedi/gestioni-sedi.component';
import { CalendarioChirurgoComponent } from './chirurgo/calendario-chirurgo/calendario-chirurgo.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, pathMatch: 'full' },

  { path: 'cliente', component: DashboardClienteComponent },
  { path: 'registrazione-cliente', component: RegistrazioneClienteComponent },
  { path: 'prenotazione', component: PrenotazioneClienteComponent },

  {
    path: 'chirurgo',
    canActivate: [chirurgoGuard],
    children: [
      { path: '', component: DashboardChirurgoComponent },
      { path: 'sedi', component: GestioniSediComponent },
      { path: 'calendario', component: CalendarioChirurgoComponent },
    ],
  },

  { path: 'login', component: LoginComponent },

  { path: '**', redirectTo: 'cliente' },
];
