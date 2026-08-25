import { Injectable, inject } from '@angular/core';
import {
  Firestore,
  collection,
  collectionData,
  doc,
  addDoc,
  updateDoc,
  query,
  where,
  CollectionReference,
  Timestamp,
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Prenotazione } from '../model/prenotazione.model';

@Injectable({ providedIn: 'root' })
export class PrenotazioniService {
  private firestore = inject(Firestore);
  private prenotazioniRef = collection(
    this.firestore,
    'prenotazioni',
  ) as CollectionReference<Prenotazione>;

  getRichiesteInAttesa(): Observable<Prenotazione[]> {
    return collectionData(
      query(this.prenotazioniRef, where('stato', '==', 'in_attesa')),
      { idField: 'id' },
    );
  }

  getPrenotazioniAccettate(): Observable<Prenotazione[]> {
    return collectionData(
      query(this.prenotazioniRef, where('stato', '==', 'accettata')),
      { idField: 'id' },
    );
  }

  creaPrenotazione(dati: {
    clienteNome: string;
    clienteContatto: string;
    sedeNome: string;
    trattamentoId: string;
    dataOra: Date;
    note?: string;
  }) {
    const nuovaPrenotazione: Prenotazione = {
      clienteNome: dati.clienteNome,
      clienteContatto: dati.clienteContatto,
      sedeNome: dati.sedeNome,
      trattamentoId: dati.trattamentoId,
      dataOra: Timestamp.fromDate(dati.dataOra),
      stato: 'in_attesa',
      note: dati.note ?? '',
      creataIl: Timestamp.now(),
    };
    return addDoc(this.prenotazioniRef, nuovaPrenotazione);
  }

  accetta(id: string) {
    const ref = doc(this.prenotazioniRef, id);
    return updateDoc(ref, { stato: 'accettata' });
  }

  rifiuta(id: string) {
    const ref = doc(this.prenotazioniRef, id);
    return updateDoc(ref, { stato: 'rifiutata' });
  }
}
