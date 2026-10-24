
import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map, startWith } from 'rxjs';
import {
  LucideAngularModule,
  Bell,
  ChevronDown,
  Search
} from 'lucide-angular';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {
  private readonly router = inject(Router);

  readonly Bell = Bell;
  readonly ChevronDown = ChevronDown;
  readonly Search = Search;

  private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map(event => event.urlAfterRedirects),
      startWith(this.router.url)
    ),
    { initialValue: this.router.url }
  );

  private readonly pageDetails: Record<string, {
    title: string;
    subtitle: string;
  }> = {
    dashboard: {
      title: 'FleetOps Dashboard',
      subtitle: 'Your fleet performance at a glance.'
    },
    customers: {
      title: 'Customers Management',
      subtitle: 'Manage your customers and their information.'
    },
    orders: {
      title: 'Orders Management',
      subtitle: 'Track and manage customer orders.'
    },
    deliveries: {
      title: 'Deliveries Management',
      subtitle: 'Monitor deliveries and their progress.'
    },
    drivers: {
      title: 'Drivers Management',
      subtitle: 'Manage your drivers and assignments.'
    },
    vehicles: {
      title: 'Vehicles Management',
      subtitle: 'Monitor your fleet and vehicle availability.'
    },
    incidents: {
      title: 'Incidents Management',
      subtitle: 'Track and resolve fleet incidents.'
    }
  };

  readonly currentPage = computed(() => {
    const section = this.currentUrl().split('?')[0].split('/')[1];
    return this.pageDetails[section] ?? this.pageDetails['dashboard'];
  });
}
