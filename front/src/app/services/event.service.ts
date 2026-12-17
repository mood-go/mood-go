// event.service.ts
import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { Event, EventResponse, isEvent } from '../models/event.model';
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

  getPage(page: number, pageSize: number, f: EventFilters): Promise<EventResponse> {
    let params = new HttpParams()
      .set('geo_distance', '47.3941,0.6848,20km')
      .set('fields', 'hasTheme,type,label,takesPlaceAt,hasDescription,offers,hasContact')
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

  // Renvoie l'événement correspondant à l'uuid, ou null s'il n'existe pas
  async getById(uuid: string): Promise<Event | null> {
    const params = new HttpParams()
      .set('filters', `uuid=${uuid}`)
      .set('fields', 'uuid,type,label,hasDescription,takesPlaceAt,isLocatedAt,hasMainRepresentation,offers')
      .set('lang', 'fr');

    const res = await firstValueFrom(
      this.http.get<unknown>(environment.dataTourismUrl, {
        headers: { 'X-API-Key': environment.dataTourismToken },
        params,
      }),
    );

    // TODO: remplacer cette vérification par un schéma Zod
    // On vérifie que la réponse contient bien un tableau "objects"
    if (typeof res !== 'object' || res === null || !('objects' in res) || !Array.isArray(res.objects)) {
      throw new Error("Réponse de l'API inattendue");
    }

    const event: unknown = res.objects[0];
    if (event === undefined) return null; // aucun événement avec cet uuid
    if (!isEvent(event)) throw new Error("Réponse de l'API inattendue");
    return event;
  }
}