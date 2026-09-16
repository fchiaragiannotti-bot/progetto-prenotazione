import { Component, Input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';

export interface Recensione {
  clienteNome: string;
  valutazione: number; // 1-5
  testo: string;
}

@Component({
  selector: 'app-recensioni',
  standalone: true,
  imports: [MatIconModule, MatCardModule],
  templateUrl: './recensioni.component.html',
  styleUrl: './recensioni.component.scss'
})
export class RecensioniComponent {
  @Input() recensioni: Recensione[] = [];

  stelle(valutazione: number): string[] {
    return Array.from({ length: 5 }, (_, i) => (i < valutazione ? 'star' : 'star_border'));
  }

  iniziali(nome: string): string {
    return nome
      .split(' ')
      .map(p => p[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }
}
