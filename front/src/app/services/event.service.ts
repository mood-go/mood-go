// angular service qui récupère les événements depuis l'API et les stocke dans des signaux pour que le template puisse les afficher
import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { EventResponse } from '../models/event.model';
import { environment } from '../../environments/environment';

export interface EventFilters {
  search: string;
  type: string;   // ex. 'Exhibition'
  theme: string;  // ex. 'Christmas'
  date: string;   // 'YYYY-MM-DD'
}

@Service()
export class EventService {
  private readonly http = inject(HttpClient);

  getPage(page: number, pageSize: number, f: EventFilters): Promise<EventResponse> {// construit les paramètres de requête
    let params = new HttpParams()
      .set('geo_distance', '47.3941,0.6848,20km')
      .set('fields', 'hasTheme,type,label,takesPlaceAt')
      .set('lang', 'fr')
      .set('page_size', pageSize)
      .set('page', page);

    // 1) Recherche texte : paramètre dédié
    if (f.search.trim()) params = params.set('search', f.search.trim());

    // 2) Autres filtres : on construit l'expression `filters`
    const clauses: string[] = [];
    if (f.type) clauses.push(`type=${f.type}`);
    if (f.theme) clauses.push(`hasTheme=${f.theme}`);
    if (f.date) {
      clauses.push(`takesPlaceAt.startDate[lte]=${f.date}`);
      clauses.push(`takesPlaceAt.endDate[gte]=${f.date}`);
    }
    if (clauses.length) params = params.set('filters', clauses.join(' AND '));

    return firstValueFrom(
      this.http.get<EventResponse>(environment.dataTourismUrl, {
        headers: { 'X-API-Key': environment.dataTourismToken },
        params,
      }),
    );
  }
}