import { CommonModule } from '@angular/common';
import {
  Component,
  ElementRef,
  HostListener,
  OnInit,
  inject,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatMenuModule } from '@angular/material/menu';

import { PrenotazioniService } from '../../../services/prenotazioni.service';
import { Prenotazione } from '../../../model/prenotazione.model';
import { ClienteToolbarComponent } from '../../shared/cliente-toolbar/cliente-toolbar.component';
import { AuthService } from '../../../services/auth.service';
import { Firestore, doc, getDoc } from '@angular/fire/firestore';
import { HomeToolbarComponent } from '../../shared/home-toolbar/home-toolbar.component';

@Component({
  selector: 'app-dashboard-cliente',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatTooltipModule,
    MatMenuModule,
    ClienteToolbarComponent,
    HomeToolbarComponent
],
  templateUrl: './dashboard-cliente.component.html',
  styleUrl: './dashboard-cliente.component.scss',
})
export class DashboardClienteComponent implements OnInit {
  private prenotazioniService = inject(PrenotazioniService);
  private auth = inject(AuthService);
  private firestore = inject(Firestore);
  private elementRef = inject(ElementRef);

  menuOpen = false;
  clienteNome = 'Cliente';
  prenotazioni: Prenotazione[] = [];
  async ngOnInit() {
    const email = this.auth.email;

    if (!email) {
      console.warn('Utente non loggato.');
      return;
    }

    const ref = doc(this.firestore, `utenti/${this.auth.uid}`);
    const snap = await getDoc(ref);

    if (snap.exists()) {
      this.clienteNome = snap.data()['nome'] ?? 'Cliente';
    }

    this.prenotazioniService
      .getPrenotazioniByCliente(email)
      .subscribe((lista) => {
        this.prenotazioni = lista;
      });
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  chiudiMenu() {
    this.menuOpen = false;
  }

  vai(sezione: string) {
    this.chiudiMenu();
  }

  @HostListener('document:click', ['$event'])
  onClickFuori(event: MouseEvent) {
    if (
      this.menuOpen &&
      !this.elementRef.nativeElement.contains(event.target)
    ) {
      this.menuOpen = false;
    }
  }
}
