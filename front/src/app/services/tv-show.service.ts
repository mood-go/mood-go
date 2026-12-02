import { inject, Service, signal } from '@angular/core';
import { Status } from '../models/status.model';
import { firstValueFrom } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { TvShow, TvShowResponse } from '../models/tvShow.model';

@Service()
export class TvShowService {
  private readonly http = inject(HttpClient);

  private readonly trending = signal<TvShow[]>([]);
  readonly trendingStatus = signal<Status>('loading');

  async getAllByTrending(): Promise<void> {
    this.trendingStatus.set('loading');
    try {
      const headers = { Authorization: `Bearer ${environment.tmdbApiTokenAccess}` };
      const response = await firstValueFrom(
        this.http.get<TvShowResponse>(`${environment.tmdbdApiUrl}/trending/tv/day?language=fr-FR`, {
          headers,
        }),
      );
      this.trending.set(response.results);
      this.trendingStatus.set('success');
    } catch (e) {
      console.error(e);
      this.trendingStatus.set('error');
    }
  }
}
