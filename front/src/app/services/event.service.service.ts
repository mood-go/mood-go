import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { environment } from '../../environments/environment.example';
import { firstValueFrom } from 'rxjs/internal/firstValueFrom';
import { Status } from '../models/status.model';
import { EventResponse, Event } from '../models/event.model';


@Service()
export class EventService {
    private readonly http = inject(HttpClient);

  private readonly trending = signal<Event[]>([]);
  readonly trendingStatus = signal<Status>('loading');

  async getAllByTrending(): Promise<void> {
    this.trendingStatus.set('loading');
    try {
      const headers = { Authorization: `Bearer ${environment.dataTourismToken}` }; //utilisation de la clée pour récuper l'API
      const response = await firstValueFrom(
        this.http.get<EventResponse>(
          `${environment.dataTourismUrl}?page_size=20&insee=37261&department=37`, //Url + filtres de l'API pour récupérer les événements de Tours
          {
            headers,
          },
        ),
      );
      this.trending.set(response.objects);
      this.trendingStatus.set('success');
      console.log(response);
    } catch (e) {
      console.error(e);
      this.trendingStatus.set('error');
    }
  }
}
