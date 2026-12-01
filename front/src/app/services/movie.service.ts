import { inject, Service, signal } from '@angular/core';
import { Status } from '../models/status.model';
import { firstValueFrom } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { TvShowAndMovie, TvShowAndMovieResponse } from '../models/tvShowAndMovie.model';

@Service()
export class MovieService {
  private readonly http = inject(HttpClient);

  private readonly trending = signal<TvShowAndMovie[]>([]);
  readonly trendingStatus = signal<Status>('loading');

  async getAllByTrending(): Promise<void> {
    this.trendingStatus.set('loading');
    try {
      const headers = { Authorization: `Bearer ${environment.tmdbApiTokenAccess}` };
      const response = await firstValueFrom(
        this.http.get<TvShowAndMovieResponse>(
          `${environment.tbmdApiUrl}/trending/movie/day?language=fr-FR`,
          {
            headers,
          },
        ),
      );
      this.trending.set(response.results);
      this.trendingStatus.set('success');
      console.log(response);
    } catch (e) {
      console.error(e);
      this.trendingStatus.set('error');
    }
  }
}
