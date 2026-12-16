import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CreateGroup } from './create-group';

describe('CreateGroup', () => {
  let component: CreateGroup;
  let fixture: ComponentFixture<CreateGroup>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateGroup],
    }).compileComponents();

    fixture = TestBed.createComponent(CreateGroup);
    component = fixture.componentInstance;
    // isOpen est un input requis : on lui donne une valeur avant le premier rendu
    fixture.componentRef.setInput('isOpen', signal(false));
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
