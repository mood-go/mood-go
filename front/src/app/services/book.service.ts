import { effect, inject, Service, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';
import { Status } from '../models/status.model';
import { HttpClient } from '@angular/common/http';
import { Book, BookResponseSchema } from '../models/book.model';

@Service()
export class BookService {
  private readonly http = inject(HttpClient);
  readonly books = signal<Book[]>([]);
  readonly bookStatus = signal<Status>('loading');

  async getFicitionalBook(): Promise<void> {
    this.bookStatus.set('loading');
    try {
      const headers = { 'X-Goog-Api-Key': environment.googleBooksApiKey };
      const response = await firstValueFrom(
        this.http.get<unknown>(
          `${environment.bookApiURL}?q=fiction&langRestrict=fr&printType=books&orderBy=newest&maxResults=20`,
          { headers },
        ),
      );
      const result = BookResponseSchema.safeParse(response);
      if (!result.success) {
        this.bookStatus.set('error');
        throw new Error(`Impossible de récuperer les livres`);
      }
      this.books.set(result.data.items);
      this.bookStatus.set('success');
    } catch (e) {
      console.error(e);
      this.bookStatus.set('error');
    }
  }
}
