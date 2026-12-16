import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { DashSidebar } from './dash-sidebar';

describe('DashSidebar', () => {
  let component: DashSidebar;
  let fixture: ComponentFixture<DashSidebar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashSidebar],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(DashSidebar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
