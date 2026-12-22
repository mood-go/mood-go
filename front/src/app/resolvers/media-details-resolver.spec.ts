import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';
import { mediaDetailsResolver } from './media-details-resolver';
import { MediaDetails } from '../models/movies-tv-book/media.model';

describe('mediaDetailsResolver', () => {
  const executeResolver: ResolveFn<MediaDetails> = (...resolverParameters) =>
    TestBed.runInInjectionContext(() => mediaDetailsResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
