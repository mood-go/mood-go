import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InternActivity } from './intern-activity';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
describe('InternActivity', () => {
  let component: InternActivity;
  let fixture: ComponentFixture<InternActivity>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InternActivity],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(InternActivity);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
