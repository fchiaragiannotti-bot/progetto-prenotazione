import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PrenotazioniService } from '../../../services/prenotazioni.service';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FullCalendarModule } from '@fullcalendar/angular';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatDatepickerModule } from '@angular/material/datepicker';

@Component({
  selector: 'app-dashboard-chirurgo',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormField,
    MatLabel,
    MatDatepickerModule,
  ],
  templateUrl: './dashboard-chirurgo.component.html',
  styleUrl: './dashboard-chirurgo.component.scss',
})
export class DashboardChirurgoComponent {
  inAttesa: any[] = [];
  accettate: any[] = [];

  evento: any;

  ngOnInit() {
    this.prenotazioniService
      .getPrenotazioniAccettate()
      .subscribe((prenotazioni) => {
        const p = prenotazioni[0];
        const start = p['dataOra'].toDate();

        this.evento = { start };
      });
  }

  constructor(private prenotazioniService: PrenotazioniService) {
    this.prenotazioniService.getRichiesteInAttesa().subscribe((data) => {
      this.inAttesa = data;
    });

    this.prenotazioniService.getPrenotazioniAccettate().subscribe((data) => {
      this.accettate = data;
      console.log(data);
    });
  }

  accetta(id: string) {
    console.log('CLICK ACCETTA → ID:', id);
    this.prenotazioniService.accetta(id);
  }

  rifiuta(id: string) {
    this.prenotazioniService.rifiuta(id);
  }

  mettiInAttesa(id: string) {
    const ref = this.prenotazioniService;
    ref.accetta(id);
  }
}
