import { Component, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  CalendarEvent,
  CalendarView,
  CalendarModule,
  DateAdapter,
  CalendarUtils,
  CalendarDateFormatter,
  CalendarEventTitleFormatter,
  CalendarA11y
} from 'angular-calendar';

import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';

import { addMinutes } from 'date-fns';

import { PrenotazioniService } from '../../../services/prenotazioni.service';
import { TrattamentiService } from '../../../services/trattamenti.service';
import { ChirurgoToolbarComponent } from '../../shared/chirurgo-toolbar/chirurgo-toolbar.component';
import { HomeToolbarComponent } from '../../shared/home-toolbar/home-toolbar.component';


@Component({
  selector: 'app-calendario-chirurgo',

  standalone: true,

  imports: [
    CommonModule,
    CalendarModule,
    ChirurgoToolbarComponent,
    HomeToolbarComponent
],

  providers: [
    {
      provide: DateAdapter,
      useFactory: adapterFactory
    },

    CalendarUtils,
    CalendarDateFormatter,
    CalendarEventTitleFormatter,
    CalendarA11y
  ],

  templateUrl: './calendario-chirurgo.component.html',

  styleUrl: './calendario-chirurgo.component.scss'
})
export class CalendarioChirurgoComponent implements OnInit {

  view: CalendarView = CalendarView.Week;

  CalendarView = CalendarView;

  viewDate: Date = new Date();

  events: CalendarEvent[] = [];
 
  @Output() isCalendario=true;
 

  constructor(
    private prenotazioniService: PrenotazioniService,
    private trattamentiService: TrattamentiService
  ) {}


  ngOnInit(): void {
    this.caricaPrenotazioni();
  }


  private caricaPrenotazioni(): void {

    this.trattamentiService
      .getTrattamenti()
      .subscribe(trattamenti => {

        this.prenotazioniService
          .getPrenotazioni()
          .subscribe(prenotazioni => {

            this.events = prenotazioni.map(p => {

              const trattamento = trattamenti.find(
                t => t.id === p.trattamentoId
              );

              const durata =
                trattamento?.durataMinuti ?? 30;

              const start =
                p.dataOra.toDate();

              const end =
                addMinutes(start, durata);


              return {
                title:
                  `${p.clienteNome} ${p.clienteCognome}`,

                start,

                end,

                color: {
                  primary: '#1976d2',
                  secondary: '#e3f2fd'
                },

                meta: {
                  cellulare: p.cellulare,
                  sede: p.sedeNome,
                  note: p.note,
                  trattamento: trattamento?.nome
                }
              };

            });

          });

      });

  }


  onEventClick(event: CalendarEvent): void {

    const meta = event.meta;

    alert(
      `Cliente: ${event.title}

Trattamento: ${meta?.trattamento ?? 'N/D'}

Cellulare: ${meta?.cellulare ?? 'N/D'}

Sede: ${meta?.sede ?? 'N/D'}

Note: ${meta?.note ?? 'Nessuna'}`
    );

  }


  previous(): void {

    this.viewDate = new Date(
      this.viewDate.getTime() -
      7 * 24 * 60 * 60 * 1000
    );

  }


  next(): void {

    this.viewDate = new Date(
      this.viewDate.getTime() +
      7 * 24 * 60 * 60 * 1000
    );

  }


  today(): void {

    this.viewDate = new Date();

  }

}

