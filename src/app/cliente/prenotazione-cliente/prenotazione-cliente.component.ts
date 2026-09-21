import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';

import { SediService } from '../../../services/sedi.service';
import { TrattamentiService } from '../../../services/trattamenti.service';
import { PrenotazioniService } from '../../../services/prenotazioni.service';
import { Sede } from '../../../model/sede.model';
import { Trattamento } from '../../../model/trattamento.model';
import { AuthService } from '../../../services/auth.service';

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
    MatDatepickerModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './prenotazione-cliente.component.html',
  styleUrl: './prenotazione-cliente.component.scss',
})
export class PrenotazioneClienteComponent implements OnInit {
  private fb = inject(FormBuilder);
  private sediService = inject(SediService);
  private trattamentiService = inject(TrattamentiService);
  private prenotazioniService = inject(PrenotazioniService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);
 private route=inject(ActivatedRoute);
 private auth=inject(AuthService);
 
  sedi: Sede[] = [];
  trattamentiFiltrati: Trattamento[] = [];
  private tuttiTrattamenti: Trattamento[] = [];

  sedeSelezionata?: Sede | null;

  orariDisponibili: string[] = [];
  caricandoOrari = false;

  inviando = false;
  oggi = new Date();

  form = this.fb.group({
    clienteNome: ['', Validators.required],
    clienteCognome: ['', Validators.required],
    clienteContatto: ['', [Validators.required, Validators.email]],
    cellulare: [
      '',
      [
        Validators.required,
        Validators.pattern(/^[0-9]+$/),
        Validators.minLength(9),
        Validators.maxLength(10),
      ],
    ],
    sedeId: ['', Validators.required],
    trattamentoId: [{ value: '', disabled: true }, Validators.required],
    data: [null as Date | null, Validators.required],
    ora: ['', Validators.required],
    note: [''],
  });

  filtroGiorni = (data: Date | null): boolean => {
    if (!data || !this.sedeSelezionata) return true;
    return (
      this.sedeSelezionata.giorniLavorativi?.includes(data.getDay()) ?? true
    );
  };

ngOnInit() {
  const id = this.route.snapshot.paramMap.get('id');

  this.sediService.getSedi().subscribe(lista => this.sedi = lista);

  this.trattamentiService.getTrattamenti().subscribe(lista => {
    this.tuttiTrattamenti = lista;

    if (id) {
      this.sediService.getSedeById(id).subscribe(sede => {
        if (!sede) return;

        this.sedeSelezionata = sede;

        this.form.patchValue({ sedeId: sede.id });

        this.trattamentiFiltrati = this.tuttiTrattamenti.filter(t =>
          t.sediDisponibili?.includes(sede.id)
        );

        this.form.get('trattamentoId')!.enable();
      });
    }
  });

  this.form.get('sedeId')!.valueChanges.subscribe(sedeId => {
    const trattamentoCtrl = this.form.get('trattamentoId')!;
    this.sedeSelezionata = this.sedi.find(s => s.id === sedeId) ?? null;

    this.form.patchValue({ data: null, ora: '' }, { emitEvent: false });
    this.orariDisponibili = [];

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

  this.form.get('data')!.valueChanges.subscribe(data => {
    this.form.patchValue({ ora: '' }, { emitEvent: false });
    if (data && this.sedeSelezionata) {
      this.aggiornaOrariDisponibili(data);
    } else {
      this.orariDisponibili = [];
    }
  });
}



  private aggiornaOrariDisponibili(data: Date) {
    if (!this.sedeSelezionata) return;
    this.caricandoOrari = true;

    const tuttiGliSlot = this.generaOrari(
      this.sedeSelezionata.oraInizio,
      this.sedeSelezionata.oraFine,
      this.sedeSelezionata.pausaInizio,
      this.sedeSelezionata.pausaFine,
    );

    this.prenotazioniService
      .getPrenotazioniPerSedeEData(this.sedeSelezionata.nome, data)
      .subscribe({
        next: (prenotazioniEsistenti) => {
          const orariOccupati = new Set(
            prenotazioniEsistenti.map((p) => {
              const d = p.dataOra.toDate();
              return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
            }),
          );

          let slotLiberi = tuttiGliSlot.filter(
            (slot) => !orariOccupati.has(slot),
          );

          const oraCorrente = new Date();
          const stessoGiorno =
            data.toDateString() === oraCorrente.toDateString();
          if (stessoGiorno) {
            slotLiberi = slotLiberi.filter((slot) => {
              const [h, m] = slot.split(':').map(Number);
              const slotDate = new Date(data);
              slotDate.setHours(h, m, 0, 0);
              return slotDate.getTime() > oraCorrente.getTime();
            });
          }

          this.orariDisponibili = slotLiberi;
          this.caricandoOrari = false;
        },
        error: (err) => {
          console.error('Errore nel recupero disponibilità:', err);
          this.orariDisponibili = [];
          this.caricandoOrari = false;
          this.snackBar.open(
            'Errore nel calcolo degli orari disponibili. Riprova tra poco.',
            'OK',
            { duration: 4000 },
          );
        },
      });
  }

  private generaOrari(
    oraInizio: string,
    oraFine: string,
    pausaInizio?: string,
    pausaFine?: string,
  ): string[] {
    const normalizza = (ora: string): [number, number] => {
      const parti = ora.split(':');
      const h = Number(parti[0]) || 0;
      const m = Number(parti[1]) || 0;
      return [h, m];
    };

    const [hIn, mIn] = normalizza(oraInizio);
    const [hFine, mFine] = normalizza(oraFine);
    const minutiInizio = hIn * 60 + mIn;
    const minutiFine = hFine * 60 + mFine;

    let minutiPausaInizio: number | null = null;
    let minutiPausaFine: number | null = null;
    if (pausaInizio && pausaFine) {
      const [hPIn, mPIn] = normalizza(pausaInizio);
      const [hPFine, mPFine] = normalizza(pausaFine);
      minutiPausaInizio = hPIn * 60 + mPIn;
      minutiPausaFine = hPFine * 60 + mPFine;
    }

    const slots: string[] = [];
    let minutiCorrenti = minutiInizio;

    while (minutiCorrenti < minutiFine) {
      const inPausa =
        minutiPausaInizio !== null &&
        minutiPausaFine !== null &&
        minutiCorrenti >= minutiPausaInizio &&
        minutiCorrenti < minutiPausaFine;

      if (!inPausa) {
        const h = Math.floor(minutiCorrenti / 60);
        const m = minutiCorrenti % 60;
        slots.push(
          `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`,
        );
      }

      minutiCorrenti += 30;
    }

    return slots;
  }

  async onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const valori = this.form.getRawValue();
    const sedeSelezionata = this.sedi.find((s) => s.id === valori.sedeId);
    if (!sedeSelezionata) {
      this.snackBar.open('Sede non valida, riprova.', 'OK', { duration: 4000 });
      return;
    }

    const [ore, minuti] = valori.ora!.split(':').map(Number);
    const dataOra = new Date(valori.data!);
    dataOra.setHours(ore, minuti, 0, 0);

    this.inviando = true;
    try {
      await this.prenotazioniService.creaPrenotazione({
        clienteId: this.auth.uid,
        clienteNome: valori.clienteNome!,
        clienteCognome: valori.clienteCognome!,
        clienteContatto: valori.clienteContatto!,
        cellulare: valori.cellulare!,
        sedeNome: sedeSelezionata.nome,
        trattamentoId: valori.trattamentoId!,
        dataOra,
        note: valori.note ?? '',
      });

      this.snackBar.open('Richiesta di prenotazione inviata!', 'OK', {
        duration: 4000,
      });
      this.router.navigate(['/cliente']);
    } catch (errore) {
      console.error(errore);
      this.snackBar.open("Errore durante l'invio, riprova.", 'OK', {
        duration: 4000,
      });
    } finally {
      this.inviando = false;
    }
  }
}
