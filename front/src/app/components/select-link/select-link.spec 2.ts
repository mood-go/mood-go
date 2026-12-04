import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SelectLink } from './select-link';

describe('SelectLink', () => {
  let component: SelectLink;
  let fixture: ComponentFixture<SelectLink>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelectLink],
    }).compileComponents();

    fixture = TestBed.createComponent(SelectLink);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
