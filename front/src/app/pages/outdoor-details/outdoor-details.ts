import { DatePipe } from '@angular/common';
import { Component, computed, inject, input, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Event } from '../../models/event.model';
import { Status } from '../../models/status.model';
import { EventService } from '../../services/event.service';

@Component({
  imports: [DatePipe],
  selector: 'app-outdoor-details',
  styleUrl: './outdoor-details.css',
  templateUrl: './outdoor-details.html',
})
export class OutdoorDetails implements OnInit {
  private readonly eventService = inject(EventService);
  private readonly router = inject(Router);

  readonly id = input.required<string>();

  readonly event = signal<Event | null>(null);
  readonly status = signal<Status>('loading');

  readonly schedule = computed(() => this.event()?.takesPlaceAt[0]);
  readonly address = computed(() => this.event()?.isLocatedAt?.[0]?.address?.[0]);
  readonly description = computed(() => this.event()?.hasDescription?.[0]?.description?.['@fr']);

  async ngOnInit(): Promise<void> {
    try {
      const event = await this.eventService.getById(this.id());
      if (event === null) {
        this.router.navigate(['/evenement/introuvable']);
        return;
      }
      this.event.set(event);
      this.status.set('success');
    } catch (e) {
      console.error(e);
      this.status.set('error');
    }
  }
}
