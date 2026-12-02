import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MovieCategories } from './movie-categories';

describe('MovieCategories', () => {
  let component: MovieCategories;
  let fixture: ComponentFixture<MovieCategories>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovieCategories],
    }).compileComponents();

    fixture = TestBed.createComponent(MovieCategories);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
