import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Location } from '@angular/common';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { EventNotFound } from './event-not-found';

describe('EventNotFound', () => {
  let fixture: ComponentFixture<EventNotFound>;
  let element: HTMLElement;
  const locationMock = { back: vi.fn() };

  beforeEach(async () => {
    locationMock.back.mockClear();

    await TestBed.configureTestingModule({
      imports: [EventNotFound],
      providers: [provideRouter([]), { provide: Location, useValue: locationMock }],
    }).compileComponents();

    fixture = TestBed.createComponent(EventNotFound);
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('should display the title', () => {
    expect(element.querySelector('h1')?.textContent).toContain('Aucune activité');
  });

  it('should go back when clicking "Retour"', () => {
    element.querySelector<HTMLButtonElement>('.back')?.click();
    expect(locationMock.back).toHaveBeenCalledTimes(1);
  });

  it('should link to the list and the home page', () => {
    const links = Array.from(element.querySelectorAll('a')).map((link) =>
      link.getAttribute('href'),
    );
    expect(links).toEqual(['/activites-interieures', '/']);
  });
});
