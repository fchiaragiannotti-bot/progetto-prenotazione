import { Injectable, inject } from '@angular/core';
import {
  Firestore, collection, collectionData, doc, addDoc, updateDoc, getDoc, getDocs,
  query, where, CollectionReference, Timestamp, runTransaction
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
    clienteNome: string;clienteCognome:string; clienteContatto: string;cellulare:string; sedeNome: string;
    trattamentoId: string; dataOra: Date; note?: string;
  }) {
    const nuovaPrenotazione: Prenotazione = {
      clienteNome: dati.clienteNome,
      clienteCognome:dati.clienteCognome,
      clienteContatto: dati.clienteContatto,
      cellulare:dati.cellulare,
      sedeNome: dati.sedeNome,
      trattamentoId: dati.trattamentoId,
      dataOra: Timestamp.fromDate(dati.dataOra),
      stato: 'in_attesa',
      note: dati.note ?? '',
      creataIl: Timestamp.now()
    };
    return addDoc(this.prenotazioniRef, nuovaPrenotazione);
  }

  // Accetta con verifica atomica: controlla che lo slot sia ancora libero
  // prima di confermare, ed elimina eventuali richieste duplicate in attesa
  async accetta(id: string): Promise<void> {
    const ref = doc(this.prenotazioniRef, id);

    // 1. Leggi la prenotazione da accettare (query normale, fuori transazione)
    const snapIniziale = await getDoc(ref);
    if (!snapIniziale.exists()) {
      throw new Error('NON_TROVATA');
    }
    const datiIniziali = snapIniziale.data();

    // 2. Trova le altre prenotazioni sullo stesso slot (query normale, fuori transazione:
    // le transazioni Firestore non supportano query, solo lettura di documenti singoli)
    const stessoSlotQuery = query(
      this.prenotazioniRef,
      where('sedeNome', '==', datiIniziali.sedeNome),
      where('dataOra', '==', datiIniziali.dataOra)
    );
    const stessoSlotSnap = await getDocs(stessoSlotQuery);
    const altriRefs = stessoSlotSnap.docs
      .filter(d => d.id !== id)
      .map(d => d.ref);

    // 3. Dentro la transazione: rileggi tutto e scrivi in modo atomico
    await runTransaction(this.firestore, async (transaction) => {
      const snap = await transaction.get(ref);
      if (!snap.exists()) {
        throw new Error('NON_TROVATA');
      }
      const dati = snap.data();
      if (dati.stato !== 'in_attesa') {
        throw new Error('GIA_GESTITA');
      }

      const altriSnap = await Promise.all(altriRefs.map(r => transaction.get(r)));

      const giaOccupato = altriSnap.some(
        (s) => s.exists() && s.data()?.stato === 'accettata'
      );
      if (giaOccupato) {
        throw new Error('SLOT_OCCUPATO');
      }

      transaction.update(ref, { stato: 'accettata' });

      altriSnap.forEach((s) => {
        if (s.exists() && s.data()?.stato === 'in_attesa') {
          transaction.update(s.ref, { stato: 'rifiutata' });
        }
      });
    });
  }

  rifiuta(id: string) {
    return updateDoc(doc(this.prenotazioniRef, id), { stato: 'rifiutata' });
  }
  getPrenotazioni(): Observable<Prenotazione[]> {
  return collectionData(this.prenotazioniRef, { idField: 'id' });
}

}
