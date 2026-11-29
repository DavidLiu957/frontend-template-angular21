import { Routes } from '@angular/router';
// import { PagesComponent } from './pages.component'; // 內含 <ngx-layout> 與 <router-outlet> 的外框元件

export const PAGES_ROUTES: Routes = [
  {
    path: '',
    // component: PagesComponent,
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