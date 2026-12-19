import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../services/Auth-Login/auth.service';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-sidebar-connected',
  styleUrl: './sidebar-connected.css',
  templateUrl: './sidebar-connected.html',
})
export class SidebarConnected {
  protected readonly isLoggedIn = inject(AuthService).isLoggedIn;
}
