import { inject, Service, signal } from '@angular/core';
import { Status } from '../models/status.model';
import { firstValueFrom, map, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Filter, filterDefault } from '../models/filter.model';
import { isTvShowDetails, isTvShowResponse, TvShow, TvShowResponse } from '../models/tvShow.model';
import { MediaDetails } from '../models/media.model';
import { toTvShowCards, toTvShowMediaDetails } from '../mappers/tvShow.mapper';
import { GenreService } from './genre.service';
import { MAX_TMDB_PAGES } from '../utils/pagination.utils';

@Service()
export class TvShowService {
  private readonly http = inject(HttpClient);
  readonly trending = signal<TvShow[]>([]);
  readonly trendingStatus = signal<Status>('loading');
  readonly filtered = signal<MediaDetails[]>([]);
  private readonly genreService = inject(GenreService);
  readonly filteringStatus = signal<Status>('loading');
  readonly totalPages = signal<number>(1);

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
    await this.genreService.getAllGenres('tv');
    this.filteringStatus.set('loading');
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
        this.http.get<unknown>(`${environment.tmdbApiUrl}/discover/tv`, {
          headers,
          params,
        }),
      );

      if (!isTvShowResponse(response)) {
        throw new Error('Réponse invalide pour la liste des séries');
      }
      const genres = this.genreService.genres();
      this.filtered.set(response.results.map((tvShow) => toTvShowCards(tvShow, genres)));
      this.totalPages.set(Math.min(response.total_pages, MAX_TMDB_PAGES));
      this.filteringStatus.set('success');
    } catch (e) {
      console.error(e);
      this.filteringStatus.set('error');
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

  async getBySearch(search: string, page: number): Promise<void> {
    this.filteringStatus.set('loading');
    await this.genreService.getAllGenres('tv');

    try {
      const headers = { Authorization: `Bearer ${environment.tmdbApiTokenAccess}` };
      const params = { query: search, page: page, language: 'fr-FR' };
      const response = await firstValueFrom(
        this.http.get<unknown>(`${environment.tmdbApiUrl}/search/tv`, { params, headers }),
      );
      if (!isTvShowResponse(response)) {
        throw new Error('Réponse invalide pour la liste des séries');
      }
      const genres = this.genreService.genres();
      this.filtered.set(response.results.map((tvShow) => toTvShowCards(tvShow, genres)));
      this.totalPages.set(Math.min(response.total_pages, MAX_TMDB_PAGES));
      this.filteringStatus.set('success');
    } catch (e) {
      console.error(e);
      this.filteringStatus.set('error');
    }
  }
}
