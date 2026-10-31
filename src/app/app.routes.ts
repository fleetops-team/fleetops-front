
import { Routes } from '@angular/router';

import { Login } from './pages/login/login';
import { Dashboard } from './pages/dashboard/dashboard';
import { Customers } from './pages/customers/customers';
import { Orders } from './pages/orders/orders';
import { Deliveries } from './pages/deliveries/deliveries';
import { Drivers } from './pages/drivers/drivers';
import { Vehicles } from './pages/vehicles/vehicles';
import { Incidents } from './pages/incidents/incidents';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: Login },

  { path: 'dashboard', component: Dashboard },
  { path: 'customers', component: Customers },
  { path: 'orders', component: Orders },
  { path: 'deliveries', component: Deliveries },
  { path: 'drivers', component: Drivers },
  { path: 'vehicles', component: Vehicles },
  { path: 'incidents', component: Incidents },

  { path: '**', redirectTo: 'login' }
];
