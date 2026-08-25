import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';

import { SediService } from '../../../services/sedi.service';
import { TrattamentiService } from '../../../services/trattamenti.service';
import { PrenotazioniService } from '../../../services/prenotazioni.service';
import { Sede } from '../../../model/sede.model';
import { Trattamento } from '../../../model/trattamento.model';

@Component({
  selector: 'app-prenotazione-cliente',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './prenotazione-cliente.component.html',
  styleUrl: './prenotazione-cliente.component.scss'
})
export class PrenotazioneClienteComponent implements OnInit {
  private fb = inject(FormBuilder);
  private sediService = inject(SediService);
  private trattamentiService = inject(TrattamentiService);
  private prenotazioniService = inject(PrenotazioniService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  sedi: Sede[] = [];
  trattamentiFiltrati: Trattamento[] = [];
  private tuttiTrattamenti: Trattamento[] = [];

  inviando = false;

  // data minima selezionabile: oggi
  dataMinima = new Date().toISOString().split('T')[0];

  form = this.fb.group({
    clienteNome: ['', Validators.required],
    clienteContatto: ['', [Validators.required, Validators.email]],
    sedeId: ['', Validators.required],
    trattamentoId: [{ value: '', disabled: true }, Validators.required],
    data: ['', Validators.required],
    ora: ['', Validators.required],
    note: ['']
  });

  ngOnInit() {
    this.sediService.getSedi().subscribe(lista => this.sedi = lista);
    this.trattamentiService.getTrattamenti().subscribe(lista => this.tuttiTrattamenti = lista);

    // quando cambia la sede, filtra i trattamenti disponibili in quella sede
    this.form.get('sedeId')!.valueChanges.subscribe(sedeId => {
      const trattamentoCtrl = this.form.get('trattamentoId')!;
      if (!sedeId) {
        this.trattamentiFiltrati = [];
        trattamentoCtrl.disable();
        trattamentoCtrl.setValue('');
        return;
      }
      this.trattamentiFiltrati = this.tuttiTrattamenti.filter(t =>
        t.sediDisponibili?.includes(sedeId)
      );
      trattamentoCtrl.enable();
      trattamentoCtrl.setValue('');
    });
  }
  async onSubmit() {
  if (this.form.invalid) {
    this.form.markAllAsTouched();
    return;
  }

  const valori = this.form.getRawValue();
  const dataOra = new Date(`${valori.data}T${valori.ora}`);

  const sedeSelezionata = this.sedi.find(s => s.id === valori.sedeId);
  if (!sedeSelezionata) {
    this.snackBar.open('Sede non valida, riprova.', 'OK', { duration: 4000 });
    return;
  }

  this.inviando = true;
  try {
    await this.prenotazioniService.creaPrenotazione({
      clienteNome: valori.clienteNome!,
      clienteContatto: valori.clienteContatto!,
      sedeNome: sedeSelezionata.nome,
      trattamentoId: valori.trattamentoId!,
      dataOra,
      note: valori.note ?? ''
    });

    this.snackBar.open('Richiesta di prenotazione inviata!', 'OK', { duration: 4000 });
    this.router.navigate(['/cliente']);
  } catch (errore) {
    console.error(errore);
    this.snackBar.open('Errore durante l\'invio, riprova.', 'OK', { duration: 4000 });
  } finally {
    this.inviando = false;
  }
}

}
