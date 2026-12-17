import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DashSidebar } from '../../components/dashboard/dash-sidebar/dash-sidebar';

@Component({
  imports: [RouterOutlet, DashSidebar],
  selector: 'app-dashboard-layout',
  styleUrl: './dashboard-layout.css',
  templateUrl: './dashboard-layout.html',
})
export class DashboardLayout {}
