import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-dash-sidebar',
  styleUrl: './dash-sidebar.css',
  templateUrl: './dash-sidebar.html',
})
export class DashSidebar {}
