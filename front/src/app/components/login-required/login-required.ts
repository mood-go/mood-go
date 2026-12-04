import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-login-required',
  styleUrl: './login-required.css',
  templateUrl: './login-required.html',
})
export class LoginRequired {}
