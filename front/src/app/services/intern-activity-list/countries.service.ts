import { inject, Service, signal } from '@angular/core';
import { Country, CountriesResponseSchema } from '../../models/movies-tv-book/countries.models';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../environments/environment';

@Service()
export class CountryService {
  private readonly http = inject(HttpClient);
  readonly countries = signal<Country[]>([]);
  loading = signal<string>('');

  async getCountries(): Promise<void> {
    this.loading.set('Chargement en cours');
    try {
      const headers = { Authorization: `Bearer ${environment.tmdbApiTokenAccess}` };

      const response = await firstValueFrom(
        this.http.get<unknown>(`${environment.tmdbApiUrl}/configuration/countries?language=fr-FR`, {
          headers,
        }),
      );
      const result = CountriesResponseSchema.safeParse(response);
      if (result.error) {
        console.error(result.error.issues);
        throw new Error('Impossible de récupérer les pays');
      }
      this.countries.set(result.data);
    } catch (e) {
      console.error(e);
    } finally {
      this.loading.set('');
    }
  }
}
