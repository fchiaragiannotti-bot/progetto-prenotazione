import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrenotazioneClienteComponent } from './prenotazione-cliente.component';

describe('PrenotazioneClienteComponent', () => {
  let component: PrenotazioneClienteComponent;
  let fixture: ComponentFixture<PrenotazioneClienteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrenotazioneClienteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrenotazioneClienteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
