import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DashSidebar } from '../../components/dash-sidebar/dash-sidebar';

@Component({
  imports: [RouterLink, DashSidebar],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
