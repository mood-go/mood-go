import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ActivityInternal } from './activity-internal';

describe('ActivityInternal', () => {
  let component: ActivityInternal;
  let fixture: ComponentFixture<ActivityInternal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActivityInternal],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(ActivityInternal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
