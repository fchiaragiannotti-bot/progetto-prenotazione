export interface Sede {
  id: string;
  nome: string;
  indirizzo: string;
  giorniLavorativi: number[]; 
  oraInizio: string;          
  oraFine: string;
  pausaInizio: string;
  pausaFine: string;
}
