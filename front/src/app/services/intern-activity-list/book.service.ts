import { inject, Service, signal } from '@angular/core';
import { firstValueFrom, map, Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Status } from '../../models/status.model';
import { HttpClient } from '@angular/common/http';
import {
  Book,
  BookResponseSchema,
  BookResponse,
  SingleBookResponseSchema,
} from '../../models/movies-tv-book/book.model';
import { Filter, filterDefault } from '../../models/movies-tv-book/filter.model';
import { MediaDetails } from '../../models/movies-tv-book/media.model';
import { toBookCards } from '../../mappers/book.mappers';
import { BOOKS_PER_PAGE, MAX_BOOK_PAGES } from '../../utils/pagination.utils';

@Service()
export class BookService {
  private readonly http = inject(HttpClient);
  readonly books = signal<Book[]>([]);
  readonly filteringStatus = signal<Status>('loading');
  private readonly cache = new Map<string, Promise<BookResponse>>();
  readonly filtered = signal<MediaDetails[]>([]);
  readonly totalPages = signal<number>(1);
  private lastKey: string | null = null;

  private async fetchWithFilter(
    filter: Filter = filterDefault,
    search: string = '',
  ): Promise<BookResponse> {
    const genres = filter.typeGenre.map((genre) => `subject:"${genre}"`);
    const keywords = search.trim();
    const terms = keywords === '' ? genres : [keywords, ...genres];
    const orderBy =
      filter.sortBy === 'newest' || filter.sortBy === 'relevance' ? filter.sortBy : 'newest';
    const query = terms.length === 0 ? 'subject:"fiction"' : terms.join(' ');
    const headers = { 'X-Goog-Api-Key': environment.googleBooksApiKey };
    const params: Record<string, string | number | boolean> = {
      q: query,
      orderBy: orderBy,
      printType: 'books',
      langRestrict: 'fr',
      maxResults: BOOKS_PER_PAGE,
      startIndex: String((filter.pageNumber - 1) * BOOKS_PER_PAGE),
    };

    const response = await firstValueFrom(
      this.http.get<unknown>(environment.bookApiURL, {
        headers,
        params,
      }),
    );
    const result = BookResponseSchema.safeParse(response);
    if (!result.success) {
      console.error(result.error.issues);
      throw new Error('Réponse invalide pour la liste des livres');
    }
    return result.data;
  }

  async getWithFilter(filter: Filter = filterDefault, search: string = ''): Promise<void> {
    const genreIds = [...filter.typeGenre].sort().join(',');
    const key = `filter|${search.trim()}|${filter.sortBy}|${filter.pageNumber}|${genreIds}`;
    this.lastKey = key;

    let request = this.cache.get(key);
    if (request === undefined) {
      this.filteringStatus.set('loading');
      request = this.fetchWithFilter(filter, search);
      this.cache.set(key, request);
    }

    try {
      const response = await request;
      if (this.lastKey !== key) {
        return;
      }

      this.filtered.set(response.items.map((book) => toBookCards(book)));
      if (filter.pageNumber === 1) {
        this.totalPages.set(
          Math.min(Math.ceil(response.totalItems / BOOKS_PER_PAGE), MAX_BOOK_PAGES),
        );
      }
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

  getById(id: string): Observable<MediaDetails> {
    const headers = { 'X-Goog-Api-Key': environment.googleBooksApiKey };
    return this.http
      .get<unknown>(`${environment.bookApiURL}/${id}`, {
        headers,
      })
      .pipe(
        map((response) => {
          const result = SingleBookResponseSchema.safeParse(response);
          if (!result.success) {
            console.error(result.error.issues);
            throw new Error(`Réponse invalide pour le livre ${id}`);
          }
          return toBookCards(result.data);
        }),
      );
  }
}
