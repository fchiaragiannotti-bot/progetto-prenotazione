import { Injectable, inject } from '@angular/core';
import {
  Firestore, collection, collectionData, doc, addDoc, updateDoc, deleteDoc,
  CollectionReference, docData
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Sede } from '../model/sede.model';

@Injectable({ providedIn: 'root' })
export class SediService {
  private firestore = inject(Firestore);
  private sediRef = collection(this.firestore, 'sedi') as CollectionReference<Sede>;

  getSedi(): Observable<Sede[]> {
    return collectionData(this.sediRef, { idField: 'id' });
  }

  creaSede(sede: Omit<Sede, 'id'>) {
    return addDoc(this.sediRef, sede);
  }

  aggiornaSede(id: string, sede: Partial<Sede>) {
    return updateDoc(doc(this.sediRef, id), sede);
  }

  eliminaSede(id: string) {
    return deleteDoc(doc(this.sediRef, id));
  }
    getSedeById(id: string): Observable<Sede | undefined> {
    const sedeDoc = doc(this.firestore, `sedi/${id}`);
    return docData(sedeDoc, { idField: 'id' }) as Observable<Sede | undefined>;
  }

}
