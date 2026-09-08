import { Timestamp } from '@angular/fire/firestore';

export interface Prenotazione {
  id?: string;
  clienteNome: string;
  clienteCognome:string;
  clienteContatto: string;
  cellulare:string;
  sedeNome: string;
  trattamentoId: string;
  dataOra: Timestamp;
  stato: 'in_attesa' | 'accettata' | 'rifiutata';
  note?: string;
  creataIl?: Timestamp;
}
