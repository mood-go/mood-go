import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { Genre } from '../models/genre.model';
import { Status } from '../models/status.model';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';
import { Activity } from '../models/filter.model';
import { GenreResponseSchema } from '../models/genre.model';

@Service()
export class GenreService {
  private readonly http = inject(HttpClient);
  readonly genres = signal<Genre[]>([]);
  readonly genreStatus = signal<Status>('loading');
  private readonly cache = new Map<Activity, Promise<Genre[]>>();

  async getAllGenres(activity: Activity): Promise<void> {
    let request = this.cache.get(activity);

    if (request === undefined) {
      this.genreStatus.set('loading');
      request = this.fetchGenres(activity);
      this.cache.set(activity, request);
    }
    try {
      this.genres.set(await request);
      this.genreStatus.set('success');
    } catch (e) {
      this.cache.delete(activity);
      console.error(e);
      this.genreStatus.set('error');
    }
  }
  private async fetchGenres(activity: Activity): Promise<Genre[]> {
    const headers = { Authorization: `Bearer ${environment.tmdbApiTokenAccess}` };
    const response = await firstValueFrom(
      this.http.get<unknown>(`${environment.tmdbApiUrl}/genre/${activity}/list?language=fr-FR`, {
        headers,
      }),
    );
    const result = GenreResponseSchema.safeParse(response);
    if (!result.success) {
      console.error(result.error.issues);
      throw new Error('Réponse invalide pour la liste des genres');
    }
    return result.data.genres;
  }
}
