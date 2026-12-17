import { Component, inject } from '@angular/core';
import { ThemeService } from '../../services/theme.service';

@Component({
  imports: [],
  selector: 'app-profile',
  styleUrl: './profile.css',
  templateUrl: './profile.html',
})
export class Profile {
  protected readonly themeService = inject(ThemeService);

  readonly firstName = 'Tim';
  readonly username = 'Username';
  readonly email = 'email@exemple.fr';
  readonly memberSince = '2026-07-21';
  readonly memberSinceLabel = '21 juillet 2026';
}
