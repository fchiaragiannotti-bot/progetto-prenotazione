import { Routes } from '@angular/router';
import { RegistrazioneClienteComponent } from './cliente/registrazione-cliente/registrazione-cliente.component';
import { DashboardClienteComponent } from './cliente/dashboard-cliente/dashboard-cliente.component';
import { PrenotazioneClienteComponent } from './cliente/prenotazione-cliente/prenotazione-cliente.component';
import { LoginComponent } from './login/login.component';
import { DashboardChirurgoComponent } from './chirurgo/dashboard-chirurgo/dashboard-chirurgo.component';
import { chirurgoGuard } from './guards/chirurgo.guard';
import { HomeComponent } from './cliente/home/home.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, pathMatch: 'full' },

  { path: 'cliente', component: DashboardClienteComponent },
  { path: 'registrazione-cliente', component: RegistrazioneClienteComponent },
  { path: 'prenotazione', component: PrenotazioneClienteComponent },

  {
    path: 'chirurgo',
    component: DashboardChirurgoComponent,
    canActivate: [chirurgoGuard],
  },

  { path: 'login', component: LoginComponent },

  { path: '**', redirectTo: 'cliente' },
];
