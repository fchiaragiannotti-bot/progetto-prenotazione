import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../../services/auth.service';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-login-cliente',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    FormsModule,
    MatCardModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './login-cliente.component.html',
  styleUrl: './login-cliente.component.scss'
})
export class LoginClienteComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  email = '';
  password = '';
  errore = '';

  async accedi() {
    try {
      await this.auth.login(this.email, this.password);

      const ruolo = await firstValueFrom(this.auth.ruolo$);

      if (ruolo !== 'cliente') {
        await this.auth.logout();
        this.errore = 'Credenziali non valide per questo accesso.';
        return;
      }

      this.router.navigate(['/cliente']);

    } catch {
      this.errore = 'Email o password errati.';
    }
  }
}
