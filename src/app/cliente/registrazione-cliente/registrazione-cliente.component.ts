import { Component } from '@angular/core';
import { ClientiService } from '../../../services/clienti.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-registrazione-cliente',
  imports:[FormsModule],
  templateUrl: './registrazione-cliente.component.html'
})
export class RegistrazioneClienteComponent {
  nome = '';
  email = '';
  telefono = '';

  constructor(
    private clientiService: ClientiService,
    private router: Router
  ) {}

  registra() {
    this.clientiService.creaCliente({
      nome: this.nome,
      email: this.email,
      telefono: this.telefono
    }).then(() => {
      this.router.navigate(['/cliente']);
    });
  }
}