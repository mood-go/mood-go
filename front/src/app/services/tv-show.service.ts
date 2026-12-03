import { inject, Service, signal } from '@angular/core';
import { Status } from '../models/status.model';
import { firstValueFrom, map, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Filter, filterDefault } from '../models/filter.model';
import { isTvShowDetails, TvShow, TvShowResponse } from '../models/tvShow.model';
import { MediaDetails } from '../models/media.model';
import { toTvShowMediaDetails } from '../mappers/tvShow.mapper';

@Service()
export class TvShowService {
  private readonly http = inject(HttpClient);
  readonly trending = signal<TvShow[]>([]);
  readonly trendingStatus = signal<Status>('loading');

  readonly filtered = signal<TvShow[]>([]);

  async getAllByTrending(): Promise<void> {
    this.trendingStatus.set('loading');
    try {
      const headers = { Authorization: `Bearer ${environment.tmdbApiTokenAccess}` };
      const response = await firstValueFrom(
        this.http.get<TvShowResponse>(`${environment.tmdbApiUrl}/trending/tv/day?language=fr-FR`, {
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

  async getWithFilter(filter: Filter = filterDefault): Promise<void> {
    this.trendingStatus.set('loading');
    try {
      const headers = { Authorization: `Bearer ${environment.tmdbApiTokenAccess}` };
      const params: Record<string, string | number | boolean> = {
        sort_by: filter.sortBy,
        page: filter.pageNumber,
        language: 'fr-FR',
        include_adult: false,
      };
      if (filter.typeGenre.length > 0) {
        params['with_genres'] = filter.typeGenre.join(',');
      }
      const response = await firstValueFrom(
        this.http.get<TvShowResponse>(`${environment.tmdbApiUrl}/discover/${filter.activity}`, {
          headers,
          params,
        }),
      );
      this.filtered.set(response.results);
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
        `${environment.tmdbApiUrl}/tv/${id}?language=fr-FR&append_to_response=credits,watch/providers`,
        {
          headers,
        },
      )
      .pipe(
        map((response) => {
          if (!isTvShowDetails(response)) {
            throw new Error(`Réponse invalide pour la série ${id}`);
          }
          return toTvShowMediaDetails(response);
        }),
      );
  }
}
