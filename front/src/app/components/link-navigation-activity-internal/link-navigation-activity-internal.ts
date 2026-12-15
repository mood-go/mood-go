import { Component, inject, input, output, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button } from '../button/button';
import { Location } from '@angular/common';
import { Router } from '@angular/router';
import { ServiceStep } from '../../services/service-step.service';


@Component({
  imports: [RouterLink, Button],
  selector: 'app-link-navigation-activity-internal',
  styleUrl: './link-navigation-activity-internal.css',
  templateUrl: './link-navigation-activity-internal.html',
})
export class LinkNavigationActivityInternal {
 private location = inject(Location);
 private router = inject(Router);
 private serviceStep = inject (ServiceStep)
 canGoBack = input(true);
 nextLink = input<string>();
 canGoNext = input<boolean>(true);
 startOverLink = '';

 goBack(): void {
   this.location.back();
 }

 
protected startOver(): void {
  this.router.navigate([this.startOverLink], { replaceUrl: true });
}

 

}
