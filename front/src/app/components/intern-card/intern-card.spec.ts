import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InternCard } from './intern-card';

describe('InternCard', () => {
  let component: InternCard;
  let fixture: ComponentFixture<InternCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InternCard],
    }).compileComponents();

    fixture = TestBed.createComponent(InternCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
