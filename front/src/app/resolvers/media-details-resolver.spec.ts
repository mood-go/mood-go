import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';
import { mediaDetailsResolver } from './media-details-resolver';

describe('mediaDetailsResolver', () => {
  const executeResolver: ResolveFn<boolean> = (...resolverParameters) =>
    TestBed.runInInjectionContext(() => mediaDetailsResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
