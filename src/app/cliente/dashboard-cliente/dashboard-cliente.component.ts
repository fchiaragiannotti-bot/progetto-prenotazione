import { CommonModule } from '@angular/common';
import { Component, ElementRef, HostListener, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { PrenotazioniService } from '../../../services/prenotazioni.service';
import { Prenotazione } from '../../../model/prenotazione.model';
import { MatMenuModule } from '@angular/material/menu';

@Component({
  selector: 'app-dashboard-cliente',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatIconModule, MatButtonModule, MatTooltipModule,MatMenuModule],
  templateUrl: './dashboard-cliente.component.html',
  styleUrl: './dashboard-cliente.component.scss'
})
export class DashboardClienteComponent implements OnInit {
  private prenotazioniService = inject(PrenotazioniService);
  private elementRef = inject(ElementRef);

  menuOpen = false;
  clienteNome = 'Francesca'; // TODO: prendilo da Auth/Firestore
  prenotazioni: Prenotazione[] = [];

  ngOnInit() {
    // TODO: filtra per cliente loggato, non tutte le prenotazioni
    this.prenotazioniService.getPrenotazioniAccettate()
      .subscribe(lista => this.prenotazioni = lista);
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  chiudiMenu() {
    this.menuOpen = false;
  }

  vai(sezione: string) {
    console.log('Vai a:', sezione);
    this.chiudiMenu();
  }

  @HostListener('document:click', ['$event'])
  onClickFuori(event: MouseEvent) {
    if (this.menuOpen && !this.elementRef.nativeElement.contains(event.target)) {
      this.menuOpen = false;
    }
  }
}
