import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { chirurgoGuard } from './chirurgo.guard';

describe('chirurgoGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => chirurgoGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
