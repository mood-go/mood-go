import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { environment } from '../../environments/environment.example';
import { firstValueFrom } from 'rxjs/internal/firstValueFrom';
import { Status } from '../models/status.model';
import { EventResponse, Event } from '../models/event.model';


@Service()
export class EventServiceService {
    private readonly http = inject(HttpClient);

  private readonly trending = signal<Event[]>([]);
  readonly trendingStatus = signal<Status>('loading');

  async getAllByTrending(): Promise<void> {
    this.trendingStatus.set('loading');
    try {
      const headers = { Authorization: `Bearer ${environment.dataTourismToken}` };
      const response = await firstValueFrom(
        this.http.get<EventResponse>(
          `${environment.dataTourismUrl}?page_size=20&insee=37261&department=37`,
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
