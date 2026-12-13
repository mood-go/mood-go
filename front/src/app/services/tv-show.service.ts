import { inject, Service, signal } from '@angular/core';
import { Status } from '../models/status.model';
import { firstValueFrom, map, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Filter, filterDefault } from '../models/filter.model';
import {
  TvShow,
  TvShowDetailsSchema,
  TvShowResponse,
  TvShowResponseSchema,
} from '../models/tvShow.model';
import { MediaDetails } from '../models/media.model';
import { toTvShowCards, toTvShowMediaDetails } from '../mappers/tvShow.mapper';
import { GenreService } from './genre.service';
import { MAX_TMDB_PAGES } from '../utils/pagination.utils';

@Service()
export class TvShowService {
  private readonly genreService = inject(GenreService);
  private readonly http = inject(HttpClient);
  readonly trending = signal<TvShow[]>([]);
  readonly filtered = signal<MediaDetails[]>([]);
  readonly totalPages = signal<number>(1);
  readonly filteringStatus = signal<Status>('loading');
  readonly trendingStatus = signal<Status>('loading');
  private readonly cache = new Map<string, Promise<TvShowResponse>>();
  private lastKey: string | null = null;

  async getAllByTrending(): Promise<void> {
    this.trendingStatus.set('loading');
    try {
      const headers = { Authorization: `Bearer ${environment.tmdbApiTokenAccess}` };
      const response = await firstValueFrom(
        this.http.get<unknown>(`${environment.tmdbApiUrl}/trending/tv/day?language=fr-FR`, {
          headers,
        }),
      );
      const result = TvShowResponseSchema.safeParse(response);
      if (!result.success) {
        console.error(result.error.issues);
        throw new Error('Réponse invalide pour les séries populaires');
      }
      this.trending.set(result.data.results);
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
          const result = TvShowDetailsSchema.safeParse(response);
          if (!result.success) {
            console.error(result.error.issues);
            throw new Error(`Réponse invalide pour la série ${id}`);
          }
          return toTvShowMediaDetails(result.data);
        }),
      );
  }
  // cumul de la recherche à l'écrit et des filtres impossible dans TMDB
  async getBySearch(search: string, page: number): Promise<void> {
    const key = `search|${search}|${page}`;
    this.lastKey = key;
    await this.genreService.getAllGenres('tv');

    let request = this.cache.get(key);
    if (request === undefined) {
      this.filteringStatus.set('loading');
      request = this.fetchBySearch(search, page);
      this.cache.set(key, request);
    }

    try {
      const response = await request;
      if (this.lastKey !== key) {
        return;
      }
      const genres = this.genreService.genres();
      this.filtered.set(response.results.map((tvShow) => toTvShowCards(tvShow, genres)));
      this.totalPages.set(Math.min(response.total_pages, MAX_TMDB_PAGES));

      this.filteringStatus.set('success');
    } catch (e) {
      this.cache.delete(key);
      console.error(e);
      if (this.lastKey !== key) {
        return;
      }
      this.filteringStatus.set('error');
    }
  }

  private async fetchBySearch(search: string, page: number): Promise<TvShowResponse> {
    const headers = { Authorization: `Bearer ${environment.tmdbApiTokenAccess}` };
    const params = { query: search, page: page, language: 'fr-FR' };

    const response = await firstValueFrom(
      this.http.get<unknown>(`${environment.tmdbApiUrl}/search/tv`, { params, headers }),
    );

    const result = TvShowResponseSchema.safeParse(response);
    if (!result.success) {
      console.error(result.error.issues);
      throw new Error('Réponse invalide pour la liste des séries');
    }
    return result.data;
  }

  async getWithFilter(filter: Filter = filterDefault): Promise<void> {
    const genreIds = [...filter.typeGenre].sort((a, b) => a - b).join(',');
    const key = `filter|${filter.sortBy}|${filter.pageNumber}|${genreIds}`;
    this.lastKey = key;
    await this.genreService.getAllGenres('tv');

    let request = this.cache.get(key);
    if (request === undefined) {
      this.filteringStatus.set('loading');
      request = this.fetchWithFilter(filter);
      this.cache.set(key, request);
    }

    try {
      const response = await request;
      if (this.lastKey !== key) {
        return;
      }
      const genres = this.genreService.genres();
      this.filtered.set(response.results.map((tvShow) => toTvShowCards(tvShow, genres)));
      this.totalPages.set(Math.min(response.total_pages, MAX_TMDB_PAGES));

      this.filteringStatus.set('success');
    } catch (e) {
      this.cache.delete(key);
      console.error(e);
      if (this.lastKey !== key) {
        return;
      }
      this.filteringStatus.set('error');
    }
  }

  private async fetchWithFilter(filter: Filter = filterDefault): Promise<TvShowResponse> {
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

    const result = TvShowResponseSchema.safeParse(response);

    if (!result.success) {
      console.error(result.error.issues);
      throw new Error('Réponse invalide pour la liste des séries');
    }
    return result.data;
  }
}
