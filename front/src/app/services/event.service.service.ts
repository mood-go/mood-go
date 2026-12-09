import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs/internal/firstValueFrom';
import { Status } from '../models/status.model';
import { EventResponse, Event } from '../models/event.model';
import { environment } from '../../environments/environment';


@Service()
export class EventService {
  private readonly http = inject(HttpClient);

  readonly events = signal<Event[]>([]);
  readonly eventStatus = signal<Status>('loading');

  async getAllByevents(): Promise<void> {
    this.eventStatus.set('loading');
    try {
      const headers = { 'X-API-Key': environment.dataTourismToken }; //utilisation de la clée pour récuper l'API
      const response = await firstValueFrom(
        this.http.get<EventResponse>(
          `${environment.dataTourismUrl}?geo_distance=47.3941%2C0.6848%2C20km&fields=type,label%2CtakesPlaceAt&lang=fr&page_size=8&page=1`, //Url + filtres de l'API pour récupérer les événements de Tours
          {
            headers,
          },
        ),
      );
      this.events.set(response.objects);
      this.eventStatus.set('success');
      console.log(response);
    } catch (e) {
      console.error(e);
      this.eventStatus.set('error');
    }
  }
  getPage(skip: number, limit:number): Promise<EventResponse> {
    return firstValueFrom(
      this.http.get<EventResponse>(
        `${environment.dataTourismUrl}?geo_distance=47.3941%2C0.6848%2C20km&fields=label%2CtakesPlaceAt&lang=fr&page_size=${limit}&page=${skip / limit + 1}`,
        {
          headers: { 'X-API-Key': environment.dataTourismToken },
        }
      )
    );
  }
}