import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CalendarioChirurgoComponent } from './calendario-chirurgo.component';

describe('CalendarioChirurgoComponent', () => {
  let component: CalendarioChirurgoComponent;
  let fixture: ComponentFixture<CalendarioChirurgoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalendarioChirurgoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CalendarioChirurgoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
