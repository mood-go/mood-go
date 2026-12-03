import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GeneralTermsOfUse } from './general-terms-of-use';

describe('GeneralTermsOfUse', () => {
  let component: GeneralTermsOfUse;
  let fixture: ComponentFixture<GeneralTermsOfUse>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GeneralTermsOfUse],
    }).compileComponents();

    fixture = TestBed.createComponent(GeneralTermsOfUse);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
