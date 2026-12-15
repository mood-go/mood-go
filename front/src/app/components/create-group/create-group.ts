import { Component, input, output, Output, signal, WritableSignal } from '@angular/core';
import { Modal } from '../modal/modal';
import { Button } from '../button/button';
import { Group } from '../../models/group.model';
import { form, FormField, required, minLength, maxLength } from '@angular/forms/signals';

@Component({
  imports: [Modal, Button],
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
    deleted_at: new Date(Date.now()),
    updated_at: new Date(Date.now()),
  });

  groupForm = form(this.groupModel, (path) => {
    required(path.name, { message: 'Le nom du groupe est obligatoire' });
    minLength(path.name, 2, { message: 'Le nom du groupe doit au minim être de 2 caractéres' });
    maxLength(path.name, 5, {});
  });
}
