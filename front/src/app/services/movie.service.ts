import { inject, Service, Signal, signal } from '@angular/core';
import { Status } from '../models/status.model';
import { firstValueFrom } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { isMovieDetails, Movie, MovieDetails, MovieResponse } from '../models/movie.model';

@Service()
export class MovieService {
  private readonly http = inject(HttpClient);

  readonly trending = signal<Movie[]>([]);
  readonly trendingStatus = signal<Status>('loading');

  readonly details = signal<MovieDetails | null>(null);
  readonly detailsStatus = signal<Status>('loading');

  async getAllByTrending(): Promise<void> {
    this.trendingStatus.set('loading');
    try {
      const headers = { Authorization: `Bearer ${environment.tmdbApiTokenAccess}` };
      const response = await firstValueFrom(
        this.http.get<MovieResponse>(
          `${environment.tmdbdApiUrl}/trending/movie/day?language=fr-FR`,
          {
            headers,
          },
        ),
      );
      this.trending.set(response.results);
      this.trendingStatus.set('success');
    } catch (e) {
      console.error(e);
      this.trendingStatus.set('error');
    }
  }

  async getById(id: Signal<string>): Promise<void> {
    this.detailsStatus.set('loading');
    try {
      const headers = { Authorization: `Bearer ${environment.tmdbApiTokenAccess}` };
      const response = await firstValueFrom(
        this.http.get<unknown>(
          `${environment.tmdbdApiUrl}/movie/${id()}?language=fr-FR&append_to_response=credits,watch/providers`,
          {
            headers,
          },
        ),
      );
      if (isMovieDetails(response)) {
        this.details.set(response);
        this.detailsStatus.set('success');
      } else {
        console.error("Ceci n'est pas un film");
        this.detailsStatus.set('error');
      }
    } catch (e) {
      console.error(e);
      this.detailsStatus.set('error');
    }
  }
}
