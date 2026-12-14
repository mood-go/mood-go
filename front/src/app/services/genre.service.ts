import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { Genre, GenreResponse } from '../models/genre.model';
import { Status } from '../models/status.model';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';
import { Activity } from '../models/filter.model';

@Service()
export class GenreService {
  private readonly http = inject(HttpClient);
  readonly genres = signal<Genre[]>([]);
  readonly genreStatus = signal<Status>('loading');

  async getAllGenres(activity: Activity): Promise<void> {
    this.genreStatus.set('loading');
    try {
      const headers = { Authorization: `Bearer ${environment.tmdbApiTokenAccess}` };
      const response = await firstValueFrom(
        this.http.get<GenreResponse>(
          `${environment.tmdbApiUrl}/genre/${activity}/list?language=fr-FR`,
          {
            headers,
          },
        ),
      );
      this.genres.set(response.genres);
      this.genreStatus.set('success');
    } catch (e) {
      console.error(e);
      this.genreStatus.set('error');
    }
  }
}
