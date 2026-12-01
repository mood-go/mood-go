import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MovieTvShowList } from './movie-tv-show-list';

describe('MovieTvShowList', () => {
  let component: MovieTvShowList;
  let fixture: ComponentFixture<MovieTvShowList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovieTvShowList],
    }).compileComponents();

    fixture = TestBed.createComponent(MovieTvShowList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
