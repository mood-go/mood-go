import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FilterList } from './filter-list';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
describe('FilterList', () => {
  let component: FilterList;
  let fixture: ComponentFixture<FilterList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FilterList],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(FilterList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
