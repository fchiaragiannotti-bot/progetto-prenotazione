import { Component, inject, HostListener } from '@angular/core';
import { AuthService } from '../../../services/auth.service';
import { Router } from '@angular/router';

import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-home-toolbar',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatIconModule,
    MatMenuModule,
    MatButtonModule
  ],
  templateUrl: './home-toolbar.component.html',
  styleUrl: './home-toolbar.component.scss'
})
export class HomeToolbarComponent {

  private auth = inject(AuthService);
  private router = inject(Router);

  user$ = this.auth.user$;
  ruolo$ = this.auth.ruolo$;

  isLogged = false;
  isCliente = false;
  isChirurgo = false;

  menuOpen = false;

  isScrolled = false;

  ngOnInit() {
    this.user$.subscribe(u => {
      this.isLogged = !!u;
    });

    this.ruolo$.subscribe(r => {
      this.isCliente = r === 'cliente';
      this.isChirurgo = r === 'chirurgo';
    });
  }

  @HostListener('window:scroll')
  onScroll() {
    this.isScrolled = window.scrollY > 10;
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  logout() {
    this.auth.logout().then(() => {
      this.router.navigate(['/']);
    });
  }
}
