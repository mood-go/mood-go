import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs/internal/firstValueFrom';
import { Status } from '../models/status.model';
import { EventResponse, Event } from '../models/event.model';
import { environment } from '../../environments/environment';


@Service()
export class EventService {
  private readonly http = inject(HttpClient);

  readonly trending = signal<Event[]>([]);
  readonly eventStatus = signal<Status>('loading');

  async getAllByTrending(): Promise<void> {
    this.eventStatus.set('loading');
    try {
      const headers = { 'X-API-Key': environment.dataTourismToken }; //utilisation de la clée pour récuper l'API
      const response = await firstValueFrom(
        this.http.get<EventResponse>(
          `${environment.dataTourismUrl}?geo_distance=47.3941%2C0.6848%2C20km&fields=label%2CtakesPlaceAt&lang=fr&page_size=100&page=1`, //Url + filtres de l'API pour récupérer les événements de Tours
          {
            headers,
          },
        ),
      );
      this.trending.set(response.objects);
      this.eventStatus.set('success');
      console.log(response);
    } catch (e) {
      console.error(e);
      this.eventStatus.set('error');
    }
  }
}
