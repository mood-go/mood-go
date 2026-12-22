import { computed, inject, Service, signal } from '@angular/core';
import { environment } from '../../environments/environment';
import { firstValueFrom } from 'rxjs';
import { Movie, MovieResponseSchema } from '../models/movies-tv-book/movie.model';
import { TvShow, TvShowResponseSchema } from '../models/movies-tv-book/tvShow.model';
import { HttpClient } from '@angular/common/http';
import { activityInternal } from '../models/model-serviceStep';

@Service()
export class ServiceStep {
  private readonly http = inject(HttpClient);
  choiceActivityInternal = signal<activityInternal>('');
  choiceType = signal<string>('');
  choiceCategory = signal<number[]>([]);
  choiceCountry = signal<string>('');
  loading = signal<string>('Chargement en cours');
  messageError = signal<string>('');
  suggestion = signal<Movie | TvShow | null>(null);

  async suggestionMovie(): Promise<void> {
    const headers = {
      Authorization: `Bearer ${environment.tmdbApiTokenAccess}`,
    };

    const params = {
      sort_by: this.choiceType(),
      with_genres: this.choiceCategory().join(','),
      with_origin_country: this.choiceCountry(),
      language: 'fr-FR',
    };

    const response = await firstValueFrom(
      this.http.get<unknown>(`${environment.tmdbApiUrl}/discover/movie`, { headers, params }),
    );

    const result = MovieResponseSchema.safeParse(response);
    if (result.error) {
      console.error(result.error.issues);
      throw new Error('Impossible de récupérer les films');
    }

    const randomIndex = Math.floor(Math.random() * result.data.results.length);

    const reponsesugestion = result.data.results[randomIndex] ?? null;

    this.suggestion.set(reponsesugestion);
  }

  async suggestionTv(): Promise<void> {
    const headers = {
      Authorization: `Bearer ${environment.tmdbApiTokenAccess}`,
    };

    const params = {
      with_genres: this.choiceCategory().join(','),
      sort_by: this.choiceType(),
      with_origin_country: this.choiceCountry(),
      language: 'fr-FR',
    };

    const response = await firstValueFrom(
      this.http.get<unknown>(`${environment.tmdbApiUrl}/discover/tv`, {
        headers,
        params,
      }),
    );

    const result = TvShowResponseSchema.safeParse(response);
    if (result.error) {
      console.error(result.error.issues);
      throw new Error('Impossible de récupérer les séries');
    }

    const randomIndex = Math.floor(Math.random() * result.data.results.length);

    const reponsesugestion = result.data.results[randomIndex] ?? null;

    this.suggestion.set(reponsesugestion);
  }

  async suggestionActivityInternal(): Promise<void> {
    try {
      if (this.choiceActivityInternal() === 'movie') {
        await this.suggestionMovie();
      }

      if (this.choiceActivityInternal() === 'tv') {
        await this.suggestionTv();
      }
    } catch (e) {
      this.messageError.set('Une erreur est survenue.');
    } finally {
      this.loading.set('');
    }
  }
}
