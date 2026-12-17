import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { OutdoorDetails } from './outdoor-details';
import { EventService } from '../../services/event.service';
import { Event } from '../../models/event.model';

const eventMock: Event = {
  uuid: 'test-id',
  label: { '@fr': 'Marché de Noël' },
  type: ['EntertainmentAndEvent'],
  takesPlaceAt: [{ startDate: '2026-11-27' }],
};

describe('OutdoorDetails', () => {
  let component: OutdoorDetails;
  let fixture: ComponentFixture<OutdoorDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OutdoorDetails],
      providers: [
        provideRouter([]),
        { provide: EventService, useValue: { getById: () => Promise.resolve(eventMock) } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(OutdoorDetails);
    fixture.componentRef.setInput('id', 'test-id');
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
