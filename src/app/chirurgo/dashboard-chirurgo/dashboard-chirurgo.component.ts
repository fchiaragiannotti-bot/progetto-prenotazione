import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PrenotazioniService } from '../../../services/prenotazioni.service';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, RouterLink } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import {MatChipsModule} from '@angular/material/chips';
import { ChirurgoToolbarComponent } from '../../shared/chirurgo-toolbar/chirurgo-toolbar.component';

@Component({
  selector: 'app-dashboard-chirurgo',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormField,
    MatLabel,
    MatDatepickerModule,
    RouterLink,
    MatToolbarModule,
    MatChipsModule,
    ChirurgoToolbarComponent
],
  templateUrl: './dashboard-chirurgo.component.html',
  styleUrl: './dashboard-chirurgo.component.scss',
})
export class DashboardChirurgoComponent implements OnInit {
  inAttesa: any[] = [];
  accettate: any[] = [];
  evento: any;
  chipCalendario = false;
  chipSedi = false;
  private router = inject(Router);

  snackBar = inject(MatSnackBar);

  constructor(private prenotazioniService: PrenotazioniService) {}

  ngOnInit() {
    this.prenotazioniService.getRichiesteInAttesa().subscribe((data) => {
      this.inAttesa = data;
    });

    this.prenotazioniService.getPrenotazioniAccettate().subscribe((data) => {
      this.accettate = data;

      if (data.length > 0) {
        const p = data[0];
        const start = p['dataOra'].toDate();
        this.evento = { start };
      }
    });
  }

  async accetta(id: string) {
    try {
      await this.prenotazioniService.accetta(id);
      this.snackBar.open('Prenotazione confermata.', 'OK', { duration: 3000 });
    } catch (err: any) {
      let messaggio = 'Errore durante la conferma. Riprova.';
      if (err.message === 'SLOT_OCCUPATO') {
        messaggio = 'Questo orario è già stato assegnato a un altro paziente.';
      } else if (err.message === 'GIA_GESTITA') {
        messaggio = 'Questa richiesta è già stata gestita.';
      }
      this.snackBar.open(messaggio, 'OK', { duration: 5000 });
    }
  }

  rifiuta(id: string) {
    this.prenotazioniService.rifiuta(id);
  }

  mettiInAttesa(id: string) {
    this.prenotazioniService.accetta(id);
  }
  vaialleSedi() {
    this.router.navigate(['/chirurgo/sedi']);
  }
  vaialCalendario(){
    this.router.navigate(['/chirurgo/calendario'])
  }
}
