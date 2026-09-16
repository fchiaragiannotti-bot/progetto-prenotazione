import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { ClienteToolbarComponent } from '../../shared/cliente-toolbar/cliente-toolbar.component';
import { SediService } from '../../../services/sedi.service';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-sede-dettaglio',
  standalone: true,
  imports: [CommonModule, MatIconModule, ClienteToolbarComponent, RouterLink],
  templateUrl: './sede-dettaglio.component.html',
  styleUrl: './sede-dettaglio.component.scss',
})
export class SedeDettaglioComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private sediService = inject(SediService);

  sede: any;
  sanitizer = inject(DomSanitizer);
  mapUrl!: SafeResourceUrl;

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    this.sediService.getSedeById(id!).subscribe((s) => {
      if(!s) return;
      this.sede = s,
          this.mapUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.google.com/maps?q=${encodeURIComponent(s.indirizzo)}&output=embed`
    );
  });
    
  }
}
