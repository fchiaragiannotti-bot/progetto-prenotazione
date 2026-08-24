import { Injectable, inject } from '@angular/core';
import {
  Firestore, collection, collectionData, doc, updateDoc,
  query, where, orderBy
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Prenotazione } from '../model/prenotazione.model';

@Injectable({ providedIn: 'root' })
export class PrenotazioniService {
  private firestore = inject(Firestore);
  private prenotazioniRef = collection(this.firestore, 'prenotazioni');

  getRichiesteInAttesa(): Observable<Prenotazione[]> {
    const q = query(
      this.prenotazioniRef,
      where('stato', '==', 'in_attesa'),
      orderBy('dataOra', 'asc')
    );
    return collectionData(q, { idField: 'id' }) as Observable<Prenotazione[]>;
  }

  getPrenotazioniAccettate(): Observable<Prenotazione[]> {
    const q = query(
      this.prenotazioniRef,
      where('stato', '==', 'accettata'),
      orderBy('dataOra', 'asc')
    );
    return collectionData(q, { idField: 'id' }) as Observable<Prenotazione[]>;
  }

  accetta(id: string): Promise<void> {
    const ref = doc(this.firestore, 'prenotazioni', id);
    return updateDoc(ref, { stato: 'accettata' });
  }

  rifiuta(id: string): Promise<void> {
    const ref = doc(this.firestore, 'prenotazioni', id);
    return updateDoc(ref, { stato: 'rifiutata' });
  }
}
