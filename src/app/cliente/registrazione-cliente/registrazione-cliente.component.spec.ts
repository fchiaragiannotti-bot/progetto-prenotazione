import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistrazioneClienteComponent } from './registrazione-cliente.component';

describe('RegistrazioneClienteComponent', () => {
  let component: RegistrazioneClienteComponent;
  let fixture: ComponentFixture<RegistrazioneClienteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistrazioneClienteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegistrazioneClienteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
