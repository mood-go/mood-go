import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChoiceIcon } from './choice-icon';

describe('ChoiceIcon', () => {
  let component: ChoiceIcon;
  let fixture: ComponentFixture<ChoiceIcon>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChoiceIcon],
    }).compileComponents();

    fixture = TestBed.createComponent(ChoiceIcon);
    component = fixture.componentInstance;
    // Input obligatoire du composant
    fixture.componentRef.setInput('icon', 'film');
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should fill the tile when selected', async () => {
    fixture.componentRef.setInput('selected', true);
    await fixture.whenStable();
    const tile: HTMLElement | null = fixture.nativeElement.querySelector('.tile');
    expect(tile?.classList.contains('is-selected')).toBe(true);
  });
});
