import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SelectLink } from './select-link';

describe('SelectLink', () => {
  let component: SelectLink;
  let fixture: ComponentFixture<SelectLink>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelectLink],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(SelectLink);
    component = fixture.componentInstance;
    // Inputs obligatoires du composant
    fixture.componentRef.setInput('nameLink', 'Film');
    fixture.componentRef.setInput('methodLink', () => {});
    fixture.componentRef.setInput('nameRouterLink', '/types');
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
