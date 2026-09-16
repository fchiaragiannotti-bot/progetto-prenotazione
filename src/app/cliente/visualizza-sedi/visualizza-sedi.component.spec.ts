import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VisualizzaSediComponent } from './visualizza-sedi.component';

describe('VisualizzaSediComponent', () => {
  let component: VisualizzaSediComponent;
  let fixture: ComponentFixture<VisualizzaSediComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VisualizzaSediComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VisualizzaSediComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
