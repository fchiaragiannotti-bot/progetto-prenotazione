import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TrattamentiService } from '../../../services/trattamenti.service';
import { RouterLink } from '@angular/router';
import { ClienteToolbarComponent } from '../../shared/cliente-toolbar/cliente-toolbar.component';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-trattamenti',
  standalone: true,
  imports: [CommonModule, RouterLink, ClienteToolbarComponent,MatIconModule],
  templateUrl: './trattamenti.component.html',
  styleUrl: './trattamenti.component.scss'
})
export class TrattamentiComponent implements OnInit {

  private trattamentiService = inject(TrattamentiService);
  trattamenti: any[] = [];

  ngOnInit() {
    this.trattamentiService.getTrattamenti().subscribe(lista => {
      this.trattamenti = lista;
    });
  }
}
