import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard.component'; // 內含 <ngx-layout> 與 <router-outlet> 的外框元件

export const routes: Routes = [
  {
    path: '',
    component: DashboardComponent,
    children: [
    //   {
    //     path: 'dashboard',
    //     loadComponent: () =>
    //       import('./dashboard/dashboard.component').then((m) => m.DashboardComponent),
    //   },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    ],
  },
];