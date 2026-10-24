import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  LucideAngularModule,
  LayoutDashboard,
  Users,
  Package,
  Truck,
  UserRound,
  CarFront,
  AlertTriangle,
  Route
} from 'lucide-angular';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, LucideAngularModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss'
})
export class Sidebar {
  readonly LayoutDashboard = LayoutDashboard;
  readonly Users = Users;
  readonly Package = Package;
  readonly Truck = Truck;
  readonly UserRound = UserRound;
  readonly CarFront = CarFront;
  readonly AlertTriangle = AlertTriangle;
  readonly Route = Route;
}
