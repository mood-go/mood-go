import { inject, Service, signal } from '@angular/core';
import { Status } from '../models/status.model';
import { firstValueFrom, map, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { isMovieDetails, Movie, MovieResponse } from '../models/movie.model';
import { MediaDetails } from '../models/media.model';
import { toMovieMediaDetails } from '../mappers/movie.mapper';


@Service()
export class MovieService {
  private readonly http = inject(HttpClient);

  readonly trending = signal<Movie[]>([]);
  readonly trendingStatus = signal<Status>('loading');

  

  async getAllByTrending(): Promise<void> {
    this.trendingStatus.set('loading');
    try {
      const headers = { Authorization: `Bearer ${environment.tmdbApiTokenAccess}` };
      const response = await firstValueFrom(
        this.http.get<MovieResponse>(
          `${environment.tmdbApiUrl}/trending/movie/day?language=fr-FR`,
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

  getById(id: string): Observable<MediaDetails> {
    const headers = { Authorization: `Bearer ${environment.tmdbApiTokenAccess}` };
    return this.http
      .get<unknown>(
        `${environment.tmdbApiUrl}/movie/${id}?language=fr-FR&append_to_response=credits,watch/providers`,
        {
          headers,
        },
      )
      .pipe(
        map((response) => {
          if (!isMovieDetails(response)) {
            throw new Error(`Réponse invalide pour le film ${id}`);
          }
          return toMovieMediaDetails(response);
        }),
      );
  }
}
