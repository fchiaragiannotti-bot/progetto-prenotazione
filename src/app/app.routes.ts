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
import { VisualizzaSediComponent } from './cliente/visualizza-sedi/visualizza-sedi.component';
import { SedeDettaglioComponent } from './cliente/sede-dettaglio/sede-dettaglio.component';
import { TrattamentiComponent } from './cliente/trattamenti/trattamenti.component';
import { authGuardCliente } from './guards/auth.guard';
import { LoginClienteComponent } from './cliente/login-cliente/login-cliente.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, pathMatch: 'full' },
  { path: 'cliente', component: DashboardClienteComponent, canActivate: [authGuardCliente]},
  { path: 'registrazione-cliente', component: RegistrazioneClienteComponent },
  { path: 'prenotazione', component: PrenotazioneClienteComponent },
  { path: 'prenotazione/:id', component: PrenotazioneClienteComponent },
  { path: 'trattamenti', component: TrattamentiComponent },
  { path: 'visualizzaSedi', component: VisualizzaSediComponent },
  { path: 'sedi/:id',component: SedeDettaglioComponent},
  {path:'login-cliente', component: LoginClienteComponent},
  {
    path: 'chirurgo',
    canActivate: [chirurgoGuard],
    children: [
      { path: '', component: DashboardChirurgoComponent },
      { path: 'sedi', component: GestioniSediComponent },
      { path: 'calendario', component: CalendarioChirurgoComponent  },
    ],
  },

  { path: 'login', component: LoginComponent },

 

];

