import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { LoadingFailed } from './loading-failed';

describe('LoadingFailed', () => {
  let component: LoadingFailed;
  let fixture: ComponentFixture<LoadingFailed>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoadingFailed],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(LoadingFailed);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('pageName', 'films');
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
