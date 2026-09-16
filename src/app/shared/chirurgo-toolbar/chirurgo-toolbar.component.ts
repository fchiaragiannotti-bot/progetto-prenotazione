import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-chirurgo-toolbar',
  imports: [MatIconModule, MatToolbarModule, MatChipsModule, CommonModule],
  templateUrl: './chirurgo-toolbar.component.html',
  styleUrl: './chirurgo-toolbar.component.scss',
})
export class ChirurgoToolbarComponent {
  chipCalendario = false;
  chipSedi = false;
  chipHome = false;
  @Input() isCalendario: boolean = false;
  @Input() isSedi: boolean = false;
  @Input() isHome: boolean = false;

  constructor(private router: Router) {}

  vaialCalendario() {
    this.router.navigate(['/chirurgo/calendario']);
  }

  vaialleSedi() {
    this.router.navigate(['/chirurgo/sedi']);
  }

  vaiallaHome() {
    this.router.navigate(['/chirurgo']);
  }
}
