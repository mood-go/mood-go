import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { OriginCountries } from './origin-countries';

describe('OriginCountries', () => {
  let component: OriginCountries;
  let fixture: ComponentFixture<OriginCountries>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OriginCountries],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(OriginCountries);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
