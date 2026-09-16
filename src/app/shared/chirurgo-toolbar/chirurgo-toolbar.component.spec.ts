import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChirurgoToolbarComponent } from './chirurgo-toolbar.component';

describe('ChirurgoToolbarComponent', () => {
  let component: ChirurgoToolbarComponent;
  let fixture: ComponentFixture<ChirurgoToolbarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChirurgoToolbarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChirurgoToolbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
