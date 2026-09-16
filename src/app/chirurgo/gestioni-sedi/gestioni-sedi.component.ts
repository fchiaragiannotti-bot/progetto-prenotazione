import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSnackBar } from '@angular/material/snack-bar';
import { firstValueFrom } from 'rxjs';
import { SediService } from '../../../services/sedi.service';
import { Sede } from '../../../model/sede.model';

import { Firestore, collection, collectionData, doc, updateDoc, arrayUnion, addDoc } from '@angular/fire/firestore';
import { ChirurgoToolbarComponent } from '../../shared/chirurgo-toolbar/chirurgo-toolbar.component';

@Component({
  selector: 'app-gestioni-sedi',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatCardModule, MatFormFieldModule,
    MatInputModule, MatButtonModule, MatIconModule, MatCheckboxModule,
    ChirurgoToolbarComponent
],
  templateUrl: './gestioni-sedi.component.html',
  styleUrl: './gestioni-sedi.component.scss'
})
export class GestioniSediComponent implements OnInit {

  private fb = inject(FormBuilder);
  private sediService = inject(SediService);
  private snackBar = inject(MatSnackBar);
  private firestore = inject(Firestore);

  sedi: Sede[] = [];
  modalitaModifica = false;
  idInModifica: string | null = null;
  salvando = false;

  giorniSettimana = [
    { valore: 1, etichetta: 'Lunedì' },
    { valore: 2, etichetta: 'Martedì' },
    { valore: 3, etichetta: 'Mercoledì' },
    { valore: 4, etichetta: 'Giovedì' },
    { valore: 5, etichetta: 'Venerdì' },
    { valore: 6, etichetta: 'Sabato' },
    { valore: 0, etichetta: 'Domenica' },
  ];

  form = this.fb.group({
    nome: ['', Validators.required],
    indirizzo: ['', Validators.required],
    giorniLavorativi: this.fb.array(this.giorniSettimana.map(() => false)),
    oraInizio: ['09:00', Validators.required],
    oraFine: ['18:00', Validators.required],
    pausaInizio: [''],
    pausaFine: [''],
  });

  ngOnInit() {
    this.sediService.getSedi().subscribe((lista) => (this.sedi = lista));
  }

  get giorniArray() {
    return this.form.get('giorniLavorativi') as any;
  }

  private resetForm() {
    this.form.reset({
      nome: '',
      indirizzo: '',
      oraInizio: '09:00',
      oraFine: '18:00',
      pausaInizio: '',
      pausaFine: '',
    });
    this.giorniArray.setValue(this.giorniSettimana.map(() => false));
    this.modalitaModifica = false;
    this.idInModifica = null;
  }

  modifica(sede: Sede) {
    this.modalitaModifica = true;
    this.idInModifica = sede.id ?? null;

    const flagGiorni = this.giorniSettimana.map((g) =>
      sede.giorniLavorativi?.includes(g.valore) ?? false
    );

    this.form.patchValue({
      nome: sede.nome,
      indirizzo: sede.indirizzo,
      oraInizio: sede.oraInizio,
      oraFine: sede.oraFine,
      pausaInizio: sede.pausaInizio ?? '',
      pausaFine: sede.pausaFine ?? '',
    });
    this.giorniArray.setValue(flagGiorni);
  }

  annullaModifica() {
    this.resetForm();
  }

async onSubmit() {
  if (this.form.invalid) {
    this.form.markAllAsTouched();
    return;
  }

  const valori = this.form.getRawValue();
  const giorniSelezionati = this.giorniSettimana
    .filter((_, i) => valori.giorniLavorativi[i])
    .map((g) => g.valore);

  if (giorniSelezionati.length === 0) {
    this.snackBar.open('Seleziona almeno un giorno lavorativo.', 'OK', { duration: 4000 });
    return;
  }

  const datiSede: Omit<Sede, 'id'> = {
    nome: valori.nome!.trim(),
    indirizzo: valori.indirizzo!.trim(),
    giorniLavorativi: giorniSelezionati,
    oraInizio: valori.oraInizio!,
    oraFine: valori.oraFine!,
    pausaInizio: valori.pausaInizio || '',
    pausaFine: valori.pausaFine || '',
  };

  this.salvando = true;

  try {
    let sedeId: string;

    const sediRef = collection(this.firestore, 'sedi');
    const sedeDoc = await addDoc(sediRef, datiSede);
    sedeId = sedeDoc.id;

    this.snackBar.open('Sede creata.', 'OK', { duration: 3000 });
const trattamentiRef = collection(this.firestore, 'trattamenti');

const trattamenti = await firstValueFrom(
  collectionData(trattamentiRef, { idField: 'id' })
);

for (const t of trattamenti) {
  const tRef = doc(this.firestore, `trattamenti/${t['id']}`);
  await updateDoc(tRef, {
    sediDisponibili: arrayUnion(sedeId)
  });
}

    

    this.resetForm();

  } catch (err) {
    console.error(err);
    this.snackBar.open('Errore durante il salvataggio. Riprova.', 'OK', { duration: 4000 });
  } finally {
    this.salvando = false;
  }
}

  async elimina(sede: Sede) {
    if (!sede.id) return;
    const confermato = confirm(`Eliminare la sede "${sede.nome}"?`);
    if (!confermato) return;

    try {
      await this.sediService.eliminaSede(sede.id);
      this.snackBar.open('Sede eliminata.', 'OK', { duration: 3000 });
      if (this.idInModifica === sede.id) this.resetForm();
    } catch (err) {
      console.error(err);
      this.snackBar.open('Errore durante l\'eliminazione. Riprova.', 'OK', { duration: 4000 });
    }
  }
}
