import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button } from '../../components/button/button';

@Component({
  imports: [RouterLink, Button],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
