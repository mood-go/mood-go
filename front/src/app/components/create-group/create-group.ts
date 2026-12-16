import { Component, computed, input, output, signal, WritableSignal } from '@angular/core';
import { Modal } from '../modal/modal';
import { Button } from '../button/button';
import { Group, GROUP_COLOR_LABELS, GroupSchema } from '../../models/group.model';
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

  protected groupColor = GroupSchema.shape.color.options;
  protected colorLabels = GROUP_COLOR_LABELS;

  colorChoice = computed(() => {
    return this.groupModel().color;
  });

  protected readonly firstLetterName = computed(() => {
    return this.groupModel().name[0];
  });

  protected readonly groupForm = form(
    this.groupModel,
    (path) => {
      required(path.name, { message: 'Saisissez le nom du groupe.' });
      required(path.color, { message: 'Choisissez une couleur pour le groupe.' });
      minLength(path.name, 2, { message: 'Le nom du groupe doit contenir au moins 2 caractères.' });
      maxLength(path.name, 50, {
        message: 'Le nom du groupe doit contenir au plus 50 caractères.',
      });
      maxLength(path.description, 255, {
        message: 'La description doit contenir au plus 255 caractères.',
      });
    },
    { submission: { action: async () => this.createGroup() } },
  );

  // TODO - connect with backend
  async createGroup() {
    return;
  }
}
