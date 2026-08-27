import { Injectable, inject } from '@angular/core';
import {
  Firestore, collection, collectionData, doc, addDoc, updateDoc,
  query, where, CollectionReference, Timestamp
} from '@angular/fire/firestore';
import { Observable, map } from 'rxjs';
import { Prenotazione } from '../model/prenotazione.model';

@Injectable({ providedIn: 'root' })
export class PrenotazioniService {
  private firestore = inject(Firestore);
  private prenotazioniRef = collection(this.firestore, 'prenotazioni') as CollectionReference<Prenotazione>;

  getRichiesteInAttesa(): Observable<Prenotazione[]> {
    return collectionData(
      query(this.prenotazioniRef, where('stato', '==', 'in_attesa')),
      { idField: 'id' }
    );
  }

  getPrenotazioniAccettate(): Observable<Prenotazione[]> {
    return collectionData(
      query(this.prenotazioniRef, where('stato', '==', 'accettata')),
      { idField: 'id' }
    );
  }

  getPrenotazioniPerSedeEData(sedeNome: string, data: Date): Observable<Prenotazione[]> {
    const inizioGiorno = new Date(data);
    inizioGiorno.setHours(0, 0, 0, 0);
    const fineGiorno = new Date(data);
    fineGiorno.setHours(23, 59, 59, 999);

    const q = query(
      this.prenotazioniRef,
      where('sedeNome', '==', sedeNome),
      where('dataOra', '>=', Timestamp.fromDate(inizioGiorno)),
      where('dataOra', '<=', Timestamp.fromDate(fineGiorno))
    );

    return collectionData(q, { idField: 'id' }).pipe(
      map(lista => lista.filter(p => p.stato !== 'rifiutata'))
    );
  }

  creaPrenotazione(dati: {
    clienteNome: string; clienteContatto: string; sedeNome: string;
    trattamentoId: string; dataOra: Date; note?: string;
  }) {
    const nuovaPrenotazione: Prenotazione = {
      clienteNome: dati.clienteNome,
      clienteContatto: dati.clienteContatto,
      sedeNome: dati.sedeNome,
      trattamentoId: dati.trattamentoId,
      dataOra: Timestamp.fromDate(dati.dataOra),
      stato: 'in_attesa',
      note: dati.note ?? '',
      creataIl: Timestamp.now()
    };
    return addDoc(this.prenotazioniRef, nuovaPrenotazione);
  }

  accetta(id: string) {
    return updateDoc(doc(this.prenotazioniRef, id), { stato: 'accettata' });
  }

  rifiuta(id: string) {
    return updateDoc(doc(this.prenotazioniRef, id), { stato: 'rifiutata' });
  }
}
