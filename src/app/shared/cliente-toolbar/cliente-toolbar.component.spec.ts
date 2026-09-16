import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClienteToolbarComponent } from './cliente-toolbar.component';

describe('ClienteToolbarComponent', () => {
  let component: ClienteToolbarComponent;
  let fixture: ComponentFixture<ClienteToolbarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClienteToolbarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClienteToolbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
