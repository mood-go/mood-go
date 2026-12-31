import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GroupCard } from './group-card';
import { Group } from '../../models/group.model';

describe('GroupdCard', () => {
  let component: GroupCard;
  let fixture: ComponentFixture<GroupCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GroupCard],
    }).compileComponents();

    fixture = TestBed.createComponent(GroupCard);
    component = fixture.componentInstance;
    const group: Group = {
      users_group_id: 1,
      name: 'Groupe de test',
      color: 'BLUE',
      description: 'Description de test',
      membersCount: 3,
      createdAt: new Date('2026-01-01'),
    };
    fixture.componentRef.setInput('group', group);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
