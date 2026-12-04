import { NgOptimizedImage } from '@angular/common';
import {
  afterRenderEffect,
  Component,
  computed,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { LoadingBar } from '../loading-bar/loading-bar';
import { ThemeService } from '../../services/theme.service';

@Component({
  imports: [NgOptimizedImage, RouterLink, LoadingBar],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
  host: {
    '(document:click)': 'closeDirectoriesOnOutsideClick($event)',
  },
})
export class Header {
  themeService = inject(ThemeService);

  protected readonly isMenuOpen = signal(false);
  protected readonly isDirectoriesOpen = signal(false);
  private readonly dropdown = viewChild.required<ElementRef<HTMLElement>>('dropdown');
  private readonly loginLink = viewChild<ElementRef<HTMLAnchorElement>>('loginLink');

  private readonly router = inject(Router);
  isNavigating = computed(() => !!this.router.currentNavigation());

  constructor() {
    afterRenderEffect(() => this.loginLink()?.nativeElement.focus());
  }

  protected toggleMenu() {
    this.isMenuOpen.update((isOpen) => !isOpen);
  }

  protected closeMenu() {
    this.isMenuOpen.set(false);
  }

  protected toggleDirectories() {
    this.isDirectoriesOpen.update((isOpen) => !isOpen);
  }

  protected closeDirectories() {
    this.isDirectoriesOpen.set(false);
  }

  protected closeDirectoriesOnOutsideClick(event: Event) {
    const target = event.target;
    if (target instanceof Node && !this.dropdown().nativeElement.contains(target)) {
      this.closeDirectories();
    }
  }
}
