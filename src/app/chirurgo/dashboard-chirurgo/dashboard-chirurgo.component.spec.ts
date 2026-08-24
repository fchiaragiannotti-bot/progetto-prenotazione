import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardChirurgoComponent } from './dashboard-chirurgo.component';

describe('DashboardChirurgoComponent', () => {
  let component: DashboardChirurgoComponent;
  let fixture: ComponentFixture<DashboardChirurgoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardChirurgoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardChirurgoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
