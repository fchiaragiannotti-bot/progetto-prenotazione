import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SedeDettaglioComponent } from './sede-dettaglio.component';

describe('SedeDettaglioComponent', () => {
  let component: SedeDettaglioComponent;
  let fixture: ComponentFixture<SedeDettaglioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SedeDettaglioComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SedeDettaglioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
