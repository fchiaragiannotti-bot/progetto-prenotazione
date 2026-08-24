export interface Prenotazione {
  id?: string;
  clienteNome: string;
  clienteContatto: string;
  sedeId: string;
  trattamentoId: string;
  dataOra: Date;
  stato: 'in_attesa' | 'accettata' | 'rifiutata';
  note?: string;
  creataIl?: Date;
}
