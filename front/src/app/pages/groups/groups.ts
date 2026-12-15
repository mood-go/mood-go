import { Component, computed, signal } from '@angular/core';
import { Pagination } from '../../components/pagination/pagination';
import { Button } from '../../components/button/button';
import { Group } from '../../models/group.model';
import { CreateGroup } from '../../components/create-group/create-group';
import { GroupCard } from '../../components/group-card/group-card';

@Component({
  imports: [Pagination, Button, CreateGroup, GroupCard],
  selector: 'app-groups',
  styleUrl: './groups.css',
  templateUrl: './groups.html',
})
export class Groups {
  isOpen = signal<boolean>(false);
  toggleOpen() {
    this.isOpen.set(!this.isOpen());
  }

  groups: Group[] = [
    {
      id: 1,
      name: 'Sortie du 11 novembre',
      membersCount: 10,
      createdAt: '2026-11-06',
      avatarColor: 'yellow',
    },
    {
      id: 2,
      name: 'Soirée cinéma',
      membersCount: 4,
      createdAt: '2026-10-20',
      avatarColor: 'blue',
    },
    {
      id: 3,
      name: 'Club lecture',
      membersCount: 6,
      createdAt: '2026-10-02',
      avatarColor: 'grey',
    },
    {
      id: 4,
      name: 'Dîner du vendredi',
      membersCount: 3,
      createdAt: '2026-09-15',
      avatarColor: 'yellow',
    },
    {
      id: 5,
      name: 'Escape game',
      membersCount: 8,
      createdAt: '2026-09-01',
      avatarColor: 'blue',
    },
    {
      id: 6,
      name: "Festival d'été",
      membersCount: 5,
      createdAt: '2026-08-12',
      avatarColor: 'grey',
    },
    {
      id: 7,
      name: "Festival d'été",
      membersCount: 5,
      createdAt: '2026-08-12',
      avatarColor: 'grey',
    },
  ];

  groupLength = computed(() => {
    return this.groups.length;
  });

  readonly pageSize = 6;
  page = signal(1);
  pageCount = computed(() => Math.max(1, Math.ceil(this.groupLength() / this.pageSize)));
  pageGroup = computed(() =>
    this.groups.slice((this.page() - 1) * this.pageSize, this.page() * this.pageSize),
  );
  changePage(page: number) {
    this.page.set(page);
  }
}
