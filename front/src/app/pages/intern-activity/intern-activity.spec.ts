import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InternActivity } from './intern-activity';

describe('InternActivity', () => {
  let component: InternActivity;
  let fixture: ComponentFixture<InternActivity>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InternActivity],
    }).compileComponents();

    fixture = TestBed.createComponent(InternActivity);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
