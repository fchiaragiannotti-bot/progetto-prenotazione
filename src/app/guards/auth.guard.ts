// auth.guards.ts
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { map, take } from 'rxjs/operators';
import { AuthService } from '../../services/auth.service';

export const authGuardCliente: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  return auth.ruolo$.pipe(
    take(1),
    map(ruolo => {
      if (ruolo === 'cliente') return true;
      router.navigate(['/login-cliente']);
      return false;
    })
  );
};

export const authGuardChirurgo: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  return auth.ruolo$.pipe(
    take(1),
    map(ruolo => {
      if (ruolo === 'chirurgo') return true;
      router.navigate(['/login-chirurgo']);
      return false;
    })
  );
};
