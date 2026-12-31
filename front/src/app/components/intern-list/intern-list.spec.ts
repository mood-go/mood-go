import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InternList } from './intern-list';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { filterDefault } from '../../models/movies-tv-book/filter.model';
describe('InternList', () => {
  let component: InternList;
  let fixture: ComponentFixture<InternList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InternList],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(InternList);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('filter', filterDefault);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
