import { Component } from '@angular/core';
import {
  LucideAngularModule,
  Package,
  Truck,
  UserRound,
  CarFront,
  ChartNoAxesColumn,
  ClipboardList
} from 'lucide-angular';

@Component({
  selector: 'app-dashboard',
  imports: [LucideAngularModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  readonly Package = Package;
  readonly Truck = Truck;
  readonly UserRound = UserRound;
  readonly CarFront = CarFront;
  readonly ChartNoAxesColumn = ChartNoAxesColumn;
  readonly ClipboardList = ClipboardList;
}
