import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LinkNavigationActivityInternal } from './link-navigation-activity-internal';

describe('LinkNavigationActivityInternal', () => {
  let component: LinkNavigationActivityInternal;
  let fixture: ComponentFixture<LinkNavigationActivityInternal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LinkNavigationActivityInternal],
    }).compileComponents();

    fixture = TestBed.createComponent(LinkNavigationActivityInternal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
