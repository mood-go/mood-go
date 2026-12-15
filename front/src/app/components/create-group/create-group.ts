import { Component, computed, input, output, signal, WritableSignal } from '@angular/core';
import { Modal } from '../modal/modal';
import { Button } from '../button/button';
import { Group } from '../../models/group.model';
import { form, FormField, required, minLength, maxLength, FormRoot } from '@angular/forms/signals';

@Component({
  imports: [Modal, Button, FormField, FormRoot],
  selector: 'app-create-group',
  styleUrl: './create-group.css',
  templateUrl: './create-group.html',
})
export class CreateGroup {
  isOpen = input.required<WritableSignal<boolean>>();
  toggleOpen = output();

  groupModel = signal<Omit<Group, 'users_group_id'>>({
    name: '',
    color: 'YELLOW',
    description: '',
    membersCount: 1,
    createdAt: new Date(Date.now()),
  });

  colorChoice = computed(() => {
    return this.groupModel().color;
  });

  fistLetterName = computed(() => {
    return this.groupModel().name[0];
  });

  groupForm = form(
    this.groupModel,
    (path) => {
      required(path.name, { message: 'Le nom du groupe est obligatoire' });
      minLength(path.name, 2, { message: 'Le nom du groupe doit au minim être de 2 caractéres' });
      maxLength(path.name, 50, { message: 'Le nom du groupe doit au maximum avoir 50 caractere' });
      maxLength(path.description, 255, {
        message: 'La description doit au maximum contenir 255 caractere',
      });
    },
    { submission: { action: async () => this.createGroup() } },
  );

  // TODO - connect with backend
  async createGroup() {
    console.log('OK');
  }
}
