import { Component, OnInit, inject } from '@angular/core';
import { FullCalendarModule } from '@fullcalendar/angular';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';

import { PrenotazioniService } from '../../../services/prenotazioni.service';
import { TrattamentiService } from '../../../services/trattamenti.service';
import { Trattamento } from '../../../model/trattamento.model';

@Component({
  selector: 'app-calendario-chirurgo',
  standalone: true,
  imports: [FullCalendarModule],
  templateUrl: './calendario-chirurgo.component.html',
  styleUrl: './calendario-chirurgo.component.scss'
})
export class CalendarioChirurgoComponent implements OnInit {

  private prenotazioniService = inject(PrenotazioniService);
  private trattamentiService = inject(TrattamentiService);

  trattamenti: Trattamento[] = [];

  calendarOptions: any = {
    initialView: 'dayGridMonth',   // ⭐ Vista Google Calendar
    plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: 'dayGridMonth,timeGridWeek,timeGridDay'
    },
    slotDuration: '00:30:00',
    events: [],
    eventClick: this.onEventClick.bind(this)
  };

  ngOnInit() {
    this.trattamentiService.getTrattamenti().subscribe(trattamenti => {
      this.trattamenti = trattamenti;

      this.prenotazioniService.getPrenotazioni().subscribe(prenotazioni => {

        this.calendarOptions.events = prenotazioni.map(p => {

          const trattamento = this.trattamenti.find(t => t.id === p.trattamentoId);
          const durata = trattamento?.durataMinuti ?? 30;

          const start = p.dataOra.toDate();
          const end = new Date(start.getTime() + durata * 60000);

          return {
            title: `${p.clienteNome} ${p.clienteCognome}`,
            start,
            end,
            backgroundColor: '#42a5f5',
            borderColor: '#1e88e5',
            textColor: '#fff',
            extendedProps: {
              cellulare: p.cellulare,
              sede: p.sedeNome,
              note: p.note,
              durata,
              trattamento: trattamento?.nome
            }
          };
        });
      });
    });
  }

  onEventClick(info: any) {
    const props = info.event.extendedProps;

    alert(
      `Cliente: ${info.event.title}
Trattamento: ${props.trattamento}
Durata: ${props.durata} minuti
Cellulare: ${props.cellulare}
Sede: ${props.sede}
Note: ${props.note ?? 'Nessuna'}`
    );
  }
}
