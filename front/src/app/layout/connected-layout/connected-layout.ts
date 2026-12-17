import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarConnected } from '../../components/Auth-Login/sidebar-connected/sidebar-connected';

@Component({
  imports: [RouterOutlet, SidebarConnected],
  selector: 'app-connected-layout',
  styleUrl: './connected-layout.css',
  templateUrl: './connected-layout.html',
})
export class ConnectedLayout {}
