import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-registrazione-cliente',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule
  ],
  templateUrl: './registrazione-cliente.component.html',
  styleUrl: './registrazione-cliente.component.scss'
})
export class RegistrazioneClienteComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  nome = '';
  email = '';
  password = '';
  errore = '';

  async registra() {
    try {
      await this.auth.registraCliente(this.email, this.password, this.nome);
      this.router.navigate(['/le-mie-prenotazioni']);
    } catch (err: any) {
      console.error(err);
      if (err.code === 'auth/email-already-in-use') {
        this.errore = 'Questa email è già registrata.';
      } else if (err.code === 'auth/weak-password') {
        this.errore = 'La password deve avere almeno 6 caratteri.';
      } else if (err.code === 'auth/invalid-email') {
        this.errore = 'Email non valida.';
      } else {
        this.errore = 'Errore durante la registrazione.';
      }
    }
  }
}
