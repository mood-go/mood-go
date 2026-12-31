import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SidebarConnected } from './sidebar-connected';

describe('SidebarConnected', () => {
  let component: SidebarConnected;
  let fixture: ComponentFixture<SidebarConnected>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SidebarConnected],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(SidebarConnected);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
