import { inject, Service, signal } from '@angular/core';
import { Status } from '../models/status.model';
import { firstValueFrom, map, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Movie, MovieDetailsSchema, MovieResponseSchema } from '../models/movie.model';
import { MediaDetails } from '../models/media.model';
import { toMovieCards, toMovieMediaDetails } from '../mappers/movie.mapper';
import { Filter, filterDefault } from '../models/filter.model';
import { GenreService } from './genre.service';
import { MAX_TMDB_PAGES } from '../utils/pagination.utils';


@Service()
export class MovieService {
  private readonly http = inject(HttpClient);
  private readonly genreService = inject(GenreService);
  readonly filtered = signal<MediaDetails[]>([]);
  readonly trending = signal<Movie[]>([]);
  readonly trendingStatus = signal<Status>('loading');
  readonly filteringStatus = signal<Status>('loading');
  readonly totalPages = signal<number>(1);

  

  async getAllByTrending(): Promise<void> {
    this.trendingStatus.set('loading');
    try {
      const headers = { Authorization: `Bearer ${environment.tmdbApiTokenAccess}` };
      const response = await firstValueFrom(
        this.http.get<unknown>(`${environment.tmdbApiUrl}/trending/movie/day?language=fr-FR`, {
          headers,
        }),
      );
      const result = MovieResponseSchema.safeParse(response);
      if (result.error) {
        console.error(result.error.issues);
        throw new Error(`Impossible de récuperer les films populaire`);
      }
      this.trending.set(result.data.results);
      this.trendingStatus.set('success');
    } catch (e) {
      console.error(e);
      this.trendingStatus.set('error');
    }
  }
  async getWithFilter(filter: Filter = filterDefault): Promise<void> {
    await this.genreService.getAllGenres('movie');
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
        this.http.get<unknown>(`${environment.tmdbApiUrl}/discover/movie`, {
          headers,
          params,
        }),
      );
      const result = MovieResponseSchema.safeParse(response);
      if (result.error) {
        console.error(result.error.issues);
        throw new Error('Réponse invalide pour la liste des films');
      }
      const genres = this.genreService.genres();
      this.filtered.set(result.data.results.map((movie) => toMovieCards(movie, genres)));
      this.totalPages.set(Math.min(result.data.total_pages, MAX_TMDB_PAGES));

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
        `${environment.tmdbApiUrl}/movie/${id}?language=fr-FR&append_to_response=credits,watch/providers`,
        {
          headers,
        },
      )
      .pipe(
        map((response) => {
          const result = MovieDetailsSchema.safeParse(response);
          if (result.error) {
            console.error(result.error.issues);
            throw new Error(`Réponse invalide pour le film ${id}`);
          }
          return toMovieMediaDetails(result.data);
        }),
      );
  }
  async getBySearch(search: string, page: number): Promise<void> {
    this.filteringStatus.set('loading');
    await this.genreService.getAllGenres('movie');

    try {
      const headers = { Authorization: `Bearer ${environment.tmdbApiTokenAccess}` };
      const params = { query: search, page: page, language: 'fr-FR' };

      const response = await firstValueFrom(
        this.http.get<unknown>(`${environment.tmdbApiUrl}/search/movie`, {
          params,
          headers,
        }),
      );

      const result = MovieResponseSchema.safeParse(response);
      if (result.error) {
        console.error(result.error.issues);
        throw new Error('Réponse invalide pour la liste des films');
      }
      const genres = this.genreService.genres();
      this.filtered.set(result.data.results.map((movie) => toMovieCards(movie, genres)));
      this.totalPages.set(Math.min(result.data.total_pages, MAX_TMDB_PAGES));

      this.filteringStatus.set('success');
    } catch (e) {
      console.error(e);
      this.filteringStatus.set('error');
    }
  }
}
