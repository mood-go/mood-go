import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GroupdCard } from './groupd-card';

describe('GroupdCard', () => {
  let component: GroupdCard;
  let fixture: ComponentFixture<GroupdCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GroupdCard],
    }).compileComponents();

    fixture = TestBed.createComponent(GroupdCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
