import { Component, ElementRef, HostListener } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { VideoCarouselComponent } from '../video-carusel/video-carusel.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, MatToolbarModule, MatButtonModule, MatMenuModule, MatIconModule, VideoCarouselComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  menuOpen = false;
  isScrolled = false;

  constructor(private elementRef: ElementRef,private router: Router) {}

  @HostListener('document:click', ['$event'])
  onClickFuori(event: MouseEvent) {
    if (this.menuOpen && !this.elementRef.nativeElement.contains(event.target)) {
      this.menuOpen = false;
    }
  }

  @HostListener('window:scroll')
  onScroll() {
    this.isScrolled = window.scrollY > 12;
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  vaialleSedi(){
    this.router.navigate(['/visualizzaSedi']);
  }
    vaiaiTrattamenti(){
    this.router.navigate(['/trattamenti']);
  }

  vaiallePrenotazioni(){
    this.router.navigate(['/cliente'])
  }
}
