import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MovieTypes } from './movie-types';

describe('MovieTypes', () => {
  let component: MovieTypes;
  let fixture: ComponentFixture<MovieTypes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovieTypes],
    }).compileComponents();

    fixture = TestBed.createComponent(MovieTypes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
