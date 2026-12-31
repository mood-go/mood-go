import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, RedirectCommand, ResolveFn, Router } from '@angular/router';
import { mediaDetailsResolver } from './media-details-resolver';
import { MediaDetails } from '../models/movies-tv-book/media.model';
import { MovieService } from '../services/intern-activity-list/movie.service';
import { firstValueFrom, isObservable, of, throwError } from 'rxjs';
import { TvShowService } from '../services/intern-activity-list/tv-show.service';
import { BookService } from '../services/intern-activity-list/book.service';

const fakeMovie: MediaDetails = {
  id: '42',
  mediaType: 'movie',
  title: 'Film de test',
  author: { name: ['Réalisatrice de test'], type: 'Réalisateur·rice' },
  releaseDate: '2026-01-01',
  duration: { duration: 120, type: 'min' },
  description: 'Résumé du film de test',
  providerUrl: null,
  casting: ['Actrice de test', 'Acteur de test'],
  rating: 7.5,
  imageUrl: null,
  imageKind: 'fallback',
  genres: ['Action'],
  bookInfo: null,
};

const fakeTvShow: MediaDetails = {
  id: '43',
  mediaType: 'tv',
  title: 'Série de test',
  author: { name: ['Créatrice de test'], type: 'Créateur·rice' },
  releaseDate: '2025-09-15',
  duration: { duration: 2, type: 'saison(s)' },
  description: 'Résumé de la série de test',
  providerUrl: null,
  casting: ['Actrice de test', 'Acteur de test'],
  rating: 8.2,
  imageUrl: null,
  imageKind: 'fallback',
  genres: ['Drame'],
  bookInfo: null,
};

const fakeBook: MediaDetails = {
  id: '44',
  mediaType: 'book',
  title: 'Livre de test',
  author: { name: ['Autrice de test'], type: 'Auteur·e' },
  releaseDate: '2024-03-10',
  duration: { duration: 320, type: 'page(s)' },
  description: 'Résumé du livre de test',
  providerUrl: null,
  casting: null,
  rating: null,
  imageUrl: null,
  imageKind: 'fallback',
  genres: ['Romans'],
  bookInfo: {
    buyUrl: null,
    publisher: 'Éditeur de test',
    price: 19.9,
    currency: 'EUR',
  },
};

const movieRoute = new ActivatedRouteSnapshot();
movieRoute.params = { id: '42', type: 'film' };
const tvRoute = new ActivatedRouteSnapshot();
tvRoute.params = { id: '43', type: 'serie' };
const bookRoute = new ActivatedRouteSnapshot();
bookRoute.params = { id: '44', type: 'livre' };
const noIdRoute = new ActivatedRouteSnapshot();
noIdRoute.params = { type: 'film' };
const noTypeRoute = new ActivatedRouteSnapshot();
noTypeRoute.params = { id: '42' };
const unknownTypeRoute = new ActivatedRouteSnapshot();
unknownTypeRoute.params = { id: '42', type: 'inconnu' };

describe('mediaDetailsResolver', () => {
  const executeResolver: ResolveFn<MediaDetails> = (...resolverParameters) =>
    TestBed.runInInjectionContext(() => mediaDetailsResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });

  it('should return the movie details when the type is film', async () => {
    const getById = vi.fn(() => of(fakeMovie));
    TestBed.configureTestingModule({
      providers: [{ provide: MovieService, useValue: { getById } }],
    });
    const state = TestBed.inject(Router).routerState.snapshot;

    const result = executeResolver(movieRoute, state);

    expect(getById).toHaveBeenCalledWith('42');
    if (!isObservable(result)) {
      throw new Error('Le resolver devrait renvoyer un Observable');
    }
    expect(await firstValueFrom(result)).toBe(fakeMovie);
  });

  it('should return the tv show details when the type is serie', async () => {
    const getById = vi.fn(() => of(fakeTvShow));
    TestBed.configureTestingModule({
      providers: [{ provide: TvShowService, useValue: { getById } }],
    });
    const state = TestBed.inject(Router).routerState.snapshot;

    const result = executeResolver(tvRoute, state);

    expect(getById).toHaveBeenCalledWith('43');
    if (!isObservable(result)) {
      throw new Error('Le resolver devrait renvoyer un Observable');
    }
    expect(await firstValueFrom(result)).toBe(fakeTvShow);
  });

  it('should return the book details when the type is livre', async () => {
    const getById = vi.fn(() => of(fakeBook));
    TestBed.configureTestingModule({
      providers: [{ provide: BookService, useValue: { getById } }],
    });
    const state = TestBed.inject(Router).routerState.snapshot;

    const result = executeResolver(bookRoute, state);

    expect(getById).toHaveBeenCalledWith('44');
    if (!isObservable(result)) {
      throw new Error('Le resolver devrait renvoyer un Observable');
    }
    expect(await firstValueFrom(result)).toBe(fakeBook);
  });

  it('should redirect to the not found page when the id is missing', () => {
    const getById = vi.fn(() => of(fakeMovie));
    TestBed.configureTestingModule({
      providers: [{ provide: MovieService, useValue: { getById } }],
    });
    const state = TestBed.inject(Router).routerState.snapshot;

    const result = executeResolver(noIdRoute, state);

    if (!(result instanceof RedirectCommand)) {
      throw new Error('Le resolver devrait rediriger');
    }
    expect(getById).not.toHaveBeenCalled();

    expect(result.redirectTo.toString()).toBe('/evenement/introuvable');
  });

  it('should redirect to the not found page when the type is missing', () => {
    const getById = vi.fn(() => of(fakeMovie));
    TestBed.configureTestingModule({
      providers: [{ provide: MovieService, useValue: { getById } }],
    });
    const state = TestBed.inject(Router).routerState.snapshot;

    const result = executeResolver(noTypeRoute, state);

    if (!(result instanceof RedirectCommand)) {
      throw new Error('Le resolver devrait rediriger');
    }
    expect(getById).not.toHaveBeenCalled();

    expect(result.redirectTo.toString()).toBe('/evenement/introuvable');
  });
  it('should redirect to the not found page when the type is unknown', () => {
    const getById = vi.fn(() => of(fakeMovie));
    TestBed.configureTestingModule({
      providers: [{ provide: MovieService, useValue: { getById } }],
    });
    const state = TestBed.inject(Router).routerState.snapshot;

    const result = executeResolver(unknownTypeRoute, state);

    if (!(result instanceof RedirectCommand)) {
      throw new Error('Le resolver devrait rediriger');
    }
    expect(getById).not.toHaveBeenCalled();

    expect(result.redirectTo.toString()).toBe('/evenement/introuvable');
  });

  it('should redirect to the not found page when the movie service fails', async () => {
    const getById = vi.fn(() => throwError(() => new Error('Erreur de test')));
    TestBed.configureTestingModule({
      providers: [{ provide: MovieService, useValue: { getById } }],
    });
    const state = TestBed.inject(Router).routerState.snapshot;

    const result = executeResolver(movieRoute, state);
    if (!isObservable(result)) {
      throw new Error('Le resolver devrait renvoyer un Observable');
    }
    const redirection = await firstValueFrom(result);

    if (!(redirection instanceof RedirectCommand)) {
      throw new Error('Le resolver devrait rediriger');
    }

    expect(getById).toHaveBeenCalledWith('42');
    expect(redirection.redirectTo.toString()).toBe('/evenement/introuvable');
  });

  it('should redirect to the not found page when the tv show service fails', async () => {
    const getById = vi.fn(() => throwError(() => new Error('Erreur de test')));
    TestBed.configureTestingModule({
      providers: [{ provide: TvShowService, useValue: { getById } }],
    });
    const state = TestBed.inject(Router).routerState.snapshot;

    const result = executeResolver(tvRoute, state);
    if (!isObservable(result)) {
      throw new Error('Le resolver devrait renvoyer un Observable');
    }
    const redirection = await firstValueFrom(result);

    if (!(redirection instanceof RedirectCommand)) {
      throw new Error('Le resolver devrait rediriger');
    }

    expect(getById).toHaveBeenCalledWith('43');
    expect(redirection.redirectTo.toString()).toBe('/evenement/introuvable');
  });

  it('should redirect to the not found page when the book service fails', async () => {
    const getById = vi.fn(() => throwError(() => new Error('Erreur de test')));
    TestBed.configureTestingModule({
      providers: [{ provide: BookService, useValue: { getById } }],
    });
    const state = TestBed.inject(Router).routerState.snapshot;

    const result = executeResolver(bookRoute, state);
    if (!isObservable(result)) {
      throw new Error('Le resolver devrait renvoyer un Observable');
    }
    const redirection = await firstValueFrom(result);

    if (!(redirection instanceof RedirectCommand)) {
      throw new Error('Le resolver devrait rediriger');
    }

    expect(getById).toHaveBeenCalledWith('44');
    expect(redirection.redirectTo.toString()).toBe('/evenement/introuvable');
  });
});
