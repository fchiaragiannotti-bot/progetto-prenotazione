import { Injectable, inject } from '@angular/core';
import { Firestore, collection, collectionData, CollectionReference } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Trattamento } from '../model/trattamento.model';

@Injectable({ providedIn: 'root' })
export class TrattamentiService {
  private firestore = inject(Firestore);
  private trattamentiRef = collection(this.firestore, 'trattamenti') as CollectionReference<Trattamento>;

  getTrattamenti(): Observable<Trattamento[]> {
    return collectionData(this.trattamentiRef, { idField: 'id' });
  }
}
