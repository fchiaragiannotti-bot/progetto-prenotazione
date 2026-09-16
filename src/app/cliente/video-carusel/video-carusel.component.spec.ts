import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VideoCaruselComponent } from './video-carusel.component';

describe('VideoCaruselComponent', () => {
  let component: VideoCaruselComponent;
  let fixture: ComponentFixture<VideoCaruselComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VideoCaruselComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VideoCaruselComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
