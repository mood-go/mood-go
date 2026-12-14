import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-profile',
  styleUrl: './profile.css',
  templateUrl: './profile.html',
})
export class Profile {
  readonly firstName = 'Tim';
  readonly username = 'Username';
  readonly email = 'email@exemple.fr';
  readonly memberSince = '2026-07-21';
  readonly memberSinceLabel = '21 juillet 2026';
}
