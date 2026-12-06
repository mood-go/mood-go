import { inject, Service, signal } from '@angular/core';
import { environment } from '../../environments/environment';
import { firstValueFrom } from 'rxjs';
import { MovieResponse, Movie } from '../models/movie.model';
import { TvShowResponse, TvShow } from '../models/tvShow.model';
import { HttpClient } from '@angular/common/http';
import { activityInternal } from '../models/model-serviceStep';



@Service()
export class ServiceStep {

    choiceActivityInternal = signal<activityInternal>('');
    choiceType = signal<string>('');

    choiceCategories = signal<number[]>([]);

    step = signal<string>('');

    loading = signal<string>('Chargement en cours');

    messageError = signal<string>('');

    http = inject(HttpClient);

    suggestion = signal<Movie | TvShow | null>(null);


    async suggestionMovie(): Promise<void> {

        const headers = {
            Authorization: `Bearer ${environment.tmdbApiTokenAccess}`
        };

        const params = {
            with_genres: this.choiceCategories().join(','),
            sort_by: this.choiceType()
        };

        const response = await firstValueFrom(
            this.http.get<MovieResponse>(
                `${environment.tmdbApiUrl}/discover/movie`,
                { headers, params }
            )
        );


        const randomIndex = Math.floor(
            Math.random() * response.results.length
        );
       

   let reponsesugestion =  response.results[randomIndex] ?? null;


   if(reponsesugestion ===  this.suggestion())
   {
     this.suggestion.set(null)
   }

   reponsesugestion =  response.results[randomIndex] ?? null;
          this.suggestion.set(reponsesugestion)
    }



    async suggestionTv(): Promise<void> {

        const headers = {
            Authorization: `Bearer ${environment.tmdbApiTokenAccess}`
        };

        const params = {
            with_genres: this.choiceCategories().join(','),
            sort_by: this.choiceType()
        };

        const response = await firstValueFrom(
            this.http.get<TvShowResponse>(
                `${environment.tmdbApiUrl}/discover/tv`,
                {
                    headers,
                    params
                }
            )
        );




        const randomIndex = Math.floor(Math.random() * response.results.length);

        const reponsesugestion =  response.results[randomIndex] ?? null;

          this.suggestion.set(reponsesugestion)


    }


    async suggestionActivityInternal(): Promise<void> {

        try {
            if (this.choiceActivityInternal() === 'movie') {
               await this.suggestionMovie();
            }

            if (this.choiceActivityInternal() === 'tv') {
                await this.suggestionTv();
            }

            
        }

        catch (e) {
            this.messageError.set('Une erreur est survenue.');
           
        }

        finally {
            this.loading.set('');
        }
    }
}

