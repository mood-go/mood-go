import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { EventDetails } from './event-details';
import { MediaDetails } from '../../models/movies-tv-book/media.model';

describe('EventDetails', () => {
  let component: EventDetails;
  let fixture: ComponentFixture<EventDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventDetails],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(EventDetails);
    component = fixture.componentInstance;
    // Input obligatoire : un média minimal pour afficher le détail
    const mediaDetails: MediaDetails = {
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
    fixture.componentRef.setInput('mediaDetails', mediaDetails);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
