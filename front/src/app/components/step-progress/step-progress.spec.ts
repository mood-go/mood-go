import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StepProgress } from './step-progress';

describe('StepProgress', () => {
  let component: StepProgress;
  let fixture: ComponentFixture<StepProgress>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StepProgress],
    }).compileComponents();

    fixture = TestBed.createComponent(StepProgress);
    component = fixture.componentInstance;
    // Inputs obligatoires du composant
    fixture.componentRef.setInput('current', 2);
    fixture.componentRef.setInput('total', 4);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
