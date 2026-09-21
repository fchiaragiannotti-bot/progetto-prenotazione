import { Injectable, inject } from '@angular/core';
import {
  Auth, createUserWithEmailAndPassword,
  signInWithEmailAndPassword, signOut, user
} from '@angular/fire/auth';
import { Firestore, doc, getDoc, setDoc } from '@angular/fire/firestore';
import { Observable, of, switchMap } from 'rxjs';

export type Ruolo = 'cliente' | 'chirurgo';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private auth = inject(Auth);
  private firestore = inject(Firestore);

  user$: Observable<any> = user(this.auth);

  ruolo$: Observable<Ruolo | null> = this.user$.pipe(
    switchMap(u => {
      if (!u) return of(null);
      return getDoc(doc(this.firestore, `utenti/${u.uid}`))
        .then(snap => (snap.exists() ? (snap.data()['ruolo'] as Ruolo) : null));
    })
  );

  login(email: string, password: string) {
    return signInWithEmailAndPassword(this.auth, email, password);
  }

  logout() {
    return signOut(this.auth);
  }

  get uid(): string | null {
    return this.auth.currentUser?.uid ?? null;
  }
  
  get email(): string | null {
  return this.auth.currentUser?.email ?? null;
}


  async registraCliente(email: string, password: string, nome: string) {
    const cred = await createUserWithEmailAndPassword(this.auth, email, password);
    await setDoc(doc(this.firestore, `utenti/${cred.user.uid}`), {
      nome, email, ruolo: 'cliente'
    });
    return cred;
  }
}
