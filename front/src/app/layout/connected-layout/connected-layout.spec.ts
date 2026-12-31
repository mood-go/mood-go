import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ConnectedLayout } from './connected-layout';

describe('ConnectedLayout', () => {
  let component: ConnectedLayout;
  let fixture: ComponentFixture<ConnectedLayout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConnectedLayout],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ConnectedLayout);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
