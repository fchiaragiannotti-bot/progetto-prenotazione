import { Component, inject, OnInit } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { SediService } from '../../../services/sedi.service';
import { Sede } from '../../../model/sede.model';
import { ClienteToolbarComponent } from '../../shared/cliente-toolbar/cliente-toolbar.component';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-visualizza-sedi',
  imports: [ MatIcon, CommonModule,ClienteToolbarComponent, RouterLink],
  templateUrl: './visualizza-sedi.component.html',
  styleUrl: './visualizza-sedi.component.scss',
})
export class VisualizzaSediComponent implements OnInit {
  private sediService = inject(SediService);
  sedi: Sede[] = [];

  ngOnInit(): void {
    this.sediService.getSedi().subscribe((lista) => (this.sedi = lista));
  }
}
