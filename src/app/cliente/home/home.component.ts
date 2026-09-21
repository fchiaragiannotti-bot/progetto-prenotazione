import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
} from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { VideoCarouselComponent } from '../video-carusel/video-carusel.component';
import { CommonModule } from '@angular/common';
import { ClienteToolbarComponent } from '../../shared/cliente-toolbar/cliente-toolbar.component';
import { HomeToolbarComponent } from '../../shared/home-toolbar/home-toolbar.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    RouterLink,
    RouterLinkActive,
    MatToolbarModule,
    MatButtonModule,
    MatMenuModule,
    MatIconModule,
    VideoCarouselComponent,
    CommonModule,
    ClienteToolbarComponent,
    HomeToolbarComponent
],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements AfterViewInit, OnDestroy {
  private jotformScript?: HTMLScriptElement;
  menuOpen = false;
  isScrolled = false;
  trattamentiStudio: string[] = [
    'Acne',
    'Macchie cutanee',
    'Filler',
    'Tossina botulinica',
    'Peeling',
    'Biostimolazione',
    'Ipertricosi',
    'Biorivitalizzazione',
    'Radiofrequenza',
    'Mesoterapia',
    'Epilazione',
    'Ultrasuoni',
    'Cavitazione',
    'Laser',
    'Adiposità localizzate',
    'Fotoringiovanimento',
    'Rilassamento cutaneo',
    'Smagliature',
    'Fibromi',
    'Verruche',
    'Xantelasmi',
  ];

  constructor(
    private elementRef: ElementRef,
    private router: Router,
  ) {}

  ngAfterViewInit(): void {
    this.caricaWidgetRecensioni();
  }

  private caricaWidgetRecensioni(): void {
    document.getElementById('jotform-widget-script')?.remove();

    const script = document.createElement('script');
    script.id = 'jotform-widget-script';
    script.src =
      'https://www.jotform.com/website-widgets/embed/01a0c30aefc870008f2fecdef65637deaf24';

    script.async = true;
    document.body.appendChild(script);

    this.jotformScript = script;
  }

  ngOnDestroy(): void {
    this.jotformScript?.remove();
    const div = document.getElementById(
      'JFWebsiteWidget-01a0c30aefc870008f2fecdef65637deaf24',
    );
    if (div) div.innerHTML = '';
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

  @HostListener('window:scroll')
  onScroll() {
    this.isScrolled = window.scrollY > 12;
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  vaialleSedi() {
    this.router.navigate(['/visualizzaSedi']);
  }
  vaiaiTrattamenti() {
    this.router.navigate(['/trattamenti']);
  }

  vaiallePrenotazioni() {
    this.router.navigate(['/cliente']);
  }
}
