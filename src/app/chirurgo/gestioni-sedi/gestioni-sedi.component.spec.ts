import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestioniSediComponent } from './gestioni-sedi.component';

describe('GestioniSediComponent', () => {
  let component: GestioniSediComponent;
  let fixture: ComponentFixture<GestioniSediComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestioniSediComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GestioniSediComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
