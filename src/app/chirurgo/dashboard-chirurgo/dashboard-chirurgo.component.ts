import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PrenotazioniService } from '../../../services/prenotazioni.service';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-dashboard-chirurgo',
  imports: [ CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule],
  templateUrl: './dashboard-chirurgo.component.html',
  styleUrl: './dashboard-chirurgo.component.scss'
})
export class DashboardChirurgoComponent {

  inAttesa: any[] = [];
  accettate: any[] = [];

  constructor(private prenotazioniService: PrenotazioniService) {
    this.prenotazioniService.getRichiesteInAttesa().subscribe(data => {
      this.inAttesa = data;
    });

    this.prenotazioniService.getPrenotazioniAccettate().subscribe(data => {
      this.accettate = data;
      console.log(data)
    });
  

  }

  accetta(id: string) {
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
