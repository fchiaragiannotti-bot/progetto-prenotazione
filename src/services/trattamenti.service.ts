import { Injectable, inject } from '@angular/core';
import {
  Firestore,
  collection,
  collectionData,
  CollectionReference,
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Trattamento } from '../model/trattamento.model';
import { map } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class TrattamentiService {
  private firestore = inject(Firestore);
  private trattamentiRef = collection(
    this.firestore,
    'trattamenti',
  ) as CollectionReference<Trattamento>;

getTrattamenti(): Observable<Trattamento[]> {
  return collectionData(this.trattamentiRef, { idField: 'id' }).pipe(
    map((trattamenti: any[]) =>
      trattamenti.map((t) => {
        const raw = t.sediDisponibili;

        let sedi: string[] = [];

        if (Array.isArray(raw)) {
          sedi = raw.map(s => s.trim());
        } else if (raw && typeof raw === 'object') {
          sedi = (Object.values(raw) as string[]).map(s => s.trim());
        } else if (typeof raw === 'string') {
          sedi = [raw.trim()];
        }

        return {
          ...t,
          sediDisponibili: sedi,
        };
      }),
    ),
  );
}


}
