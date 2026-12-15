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
      users_group_id: 1,
      name: 'Sortie du 11 novembre',
      color: 'YELLOW',
      description: 'Balade et resto pour le pont du 11 novembre.',
      membersCount: 10,
      createdAt: new Date('2026-11-06'),
      updated_at: new Date('2026-11-06'),
      deleted_at: new Date('2026-11-06'),
    },
    {
      users_group_id: 2,
      name: 'Soirée cinéma',
      color: 'BLUE',
      description: 'Une séance par mois, on vote pour le film.',
      membersCount: 4,
      createdAt: new Date('2026-10-20'),
      updated_at: new Date('2026-10-20'),
      deleted_at: new Date('2026-10-20'),
    },
    {
      users_group_id: 3,
      name: 'Club lecture',
      color: 'GREY',
      description: 'Un livre par mois, on en parle autour d’un café.',
      membersCount: 6,
      createdAt: new Date('2026-10-02'),
      updated_at: new Date('2026-10-02'),
      deleted_at: new Date('2026-10-02'),
    },
    {
      users_group_id: 4,
      name: 'Dîner du vendredi',
      color: 'RED',
      description: 'Chacun choisit le restaurant à tour de rôle.',
      membersCount: 3,
      createdAt: new Date('2026-09-15'),
      updated_at: new Date('2026-09-15'),
      deleted_at: new Date('2026-09-15'),
    },
    {
      users_group_id: 5,
      name: 'Escape game',
      color: 'GREEN',
      description: 'Des énigmes, un chrono et beaucoup de cris.',
      membersCount: 8,
      createdAt: new Date('2026-09-01'),
      updated_at: new Date('2026-09-01'),
      deleted_at: new Date('2026-09-01'),
    },
    {
      users_group_id: 6,
      name: "Festival d'été",
      color: 'WHITE',
      description: 'Organisation du covoiturage et des places.',
      membersCount: 5,
      createdAt: new Date('2026-08-12'),
      updated_at: new Date('2026-08-12'),
      deleted_at: new Date('2026-08-12'),
    },
    {
      users_group_id: 7,
      name: 'Randonnée',
      color: 'BLUE',
      description: 'Sorties nature le dimanche matin.',
      membersCount: 7,
      createdAt: new Date('2026-07-28'),
      updated_at: new Date('2026-07-28'),
      deleted_at: new Date('2026-07-28'),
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
