import { inject, Service , signal } from '@angular/core';
import { Country, CountriesResponse } from '../models/countries.models';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';


@Service()
export class CountryService {

 private readonly http = inject(HttpClient)
 readonly countries = signal<Country[]>([]);
 loading = signal<string>('')

async getCountries(): Promise<void> {

  this.loading.set('Chargement en cours')
  try {
      const headers = { Authorization: `Bearer ${environment.tmdbApiTokenAccess}` };
      // Réponse non typée : on la vérifie avant de l'utiliser
      const response = await firstValueFrom(
        this.http.get<CountriesResponse>(`${environment.tmdbApiUrl}/configuration/countries?language=fr-FR`, { headers })
      );
      if (response) {
        this.countries.set(response);
      } else {
      }
    } catch (e) {
      console.error(e);
    }
    finally{
       this.loading.set('')
    }
  }
}
