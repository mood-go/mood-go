import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CollaboEventListItem } from './collabo-event-list-item';

describe('CollaboEventListItem', () => {
  let component: CollaboEventListItem;
  let fixture: ComponentFixture<CollaboEventListItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CollaboEventListItem],
    }).compileComponents();

    fixture = TestBed.createComponent(CollaboEventListItem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
