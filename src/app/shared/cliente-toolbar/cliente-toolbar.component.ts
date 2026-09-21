import {
  Component,
  ElementRef,
  HostListener,
  inject,
  Input,
  OnInit,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth.service';
@Component({
  selector: 'app-cliente-toolbar',
  imports: [
    RouterLink,
    RouterLinkActive,
    MatToolbarModule,
    MatButtonModule,
    MatMenuModule,
    MatIconModule,
    CommonModule,
  ],
  templateUrl: './cliente-toolbar.component.html',
  styleUrl: './cliente-toolbar.component.scss',
})
export class ClienteToolbarComponent implements OnInit {
  menuOpen = false;
  isScrolled = false;
  isLogged = false;
  @Input() isHome = false;
  @Input() isSedi = false;
  @Input() isPrenotazioni=false;
  
  auth = inject(AuthService);
  constructor(private elementRef: ElementRef) {}
  @HostListener('document:click', ['$event']) onClickFuori(event: MouseEvent) {
    if (
      this.menuOpen &&
      !this.elementRef.nativeElement.contains(event.target)
    ) {
      this.menuOpen = false;
    }
  }
  @HostListener('window:scroll') onScroll() {
    this.isScrolled = window.scrollY > 12;
  }

  ngOnInit(): void {
    this.auth.user$.subscribe((u) => {
      this.isLogged = !!u;
    });
  }
  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  logout() {
    this.auth.logout();
  }
}
