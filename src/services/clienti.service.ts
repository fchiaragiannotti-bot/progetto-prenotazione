import { Injectable, inject } from '@angular/core';
import { Firestore, collection, addDoc } from '@angular/fire/firestore';

@Injectable({ providedIn: 'root' })
export class ClientiService {
  private firestore = inject(Firestore);
  private clientiRef = collection(this.firestore, 'clienti');

  creaCliente(data: any) {
    return addDoc(this.clientiRef, data);
  }
}
