import { CommonModule } from '@angular/common';
import { Component, ElementRef, Input, ViewChild } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

export interface VideoTestimonianza {
  id: string;
  videoUrl: string;
  poster?: string;
  clienteNome: string;
  trattamento?: string;
}

@Component({
  selector: 'app-video-carousel',
  standalone: true,
  imports: [MatIconModule, CommonModule],
    templateUrl: './video-carusel.component.html',
  styleUrl: './video-carusel.component.scss'
})
export class VideoCarouselComponent {
  @Input() video: VideoTestimonianza[] = [];
  @ViewChild('track') track!: ElementRef<HTMLDivElement>;

  scroll(direction: number) {
    const el = this.track.nativeElement;
    const slide = el.querySelector<HTMLElement>('.video-slide');
    const width = (slide?.clientWidth ?? 280) + 16;
    el.scrollBy({ left: direction * width, behavior: 'smooth' });
  }
}
