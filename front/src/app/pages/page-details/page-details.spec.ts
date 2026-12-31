import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PageDetails } from './page-details';
import { MediaDetails } from '../../models/movies-tv-book/media.model';

describe('PageDetails', () => {
  let component: PageDetails;
  let fixture: ComponentFixture<PageDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageDetails],
    }).compileComponents();

    fixture = TestBed.createComponent(PageDetails);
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
    fixture.componentRef.setInput('mediaDetails', media);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
