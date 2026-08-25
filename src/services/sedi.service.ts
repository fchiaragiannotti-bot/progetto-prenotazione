import { Injectable, inject } from '@angular/core';
import { Firestore, collection, collectionData, CollectionReference } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Sede } from '../model/sede.model';

@Injectable({ providedIn: 'root' })
export class SediService {
  private firestore = inject(Firestore);
  private sediRef = collection(this.firestore, 'sedi') as CollectionReference<Sede>;

  getSedi(): Observable<Sede[]> {
    return collectionData(this.sediRef, { idField: 'id' });
  }
}
