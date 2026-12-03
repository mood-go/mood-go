import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Confidentiality } from './confidentiality';

describe('Confidentiality', () => {
  let component: Confidentiality;
  let fixture: ComponentFixture<Confidentiality>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Confidentiality],
    }).compileComponents();

    fixture = TestBed.createComponent(Confidentiality);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
