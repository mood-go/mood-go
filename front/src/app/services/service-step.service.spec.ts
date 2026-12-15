import { TestBed } from '@angular/core/testing';
import { ServiceStep } from './service-step.service';

describe('ServiceStep', () => {
  let service: ServiceStep;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServiceStep);
  })
  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
