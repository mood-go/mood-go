import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InternCard } from './intern-card';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('InternCard', () => {
  let component: InternCard;
  let fixture: ComponentFixture<InternCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InternCard],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(InternCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
