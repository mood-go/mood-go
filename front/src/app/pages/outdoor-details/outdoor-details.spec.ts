import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OutdoorDetails } from './outdoor-details';

describe('OutdoorDetails', () => {
  let component: OutdoorDetails;
  let fixture: ComponentFixture<OutdoorDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OutdoorDetails],
    }).compileComponents();

    fixture = TestBed.createComponent(OutdoorDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
