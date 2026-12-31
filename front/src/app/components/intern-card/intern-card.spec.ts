import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InternCard } from './intern-card';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { MediaDetails } from '../../models/movies-tv-book/media.model';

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
    const media: MediaDetails = {
      id: '1',
      mediaType: 'movie',
      title: 'Film de test',
      author: null,
      releaseDate: null,
      duration: null,
      description: null,
      providerUrl: null,
      casting: null,
      rating: null,
      imageUrl: null,
      imageKind: 'fallback',
      genres: [],
      bookInfo: null,
    };
    fixture.componentRef.setInput('media', media);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
