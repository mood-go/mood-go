import { Service, signal } from '@angular/core';

@Service()
export class ServiceStep {

  choiceType = signal<string>('');

    choiceCategories = signal<number[]>([]);
}
