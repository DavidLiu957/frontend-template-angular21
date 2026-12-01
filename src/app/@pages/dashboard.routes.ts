import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard.component'; // 內含 <ngx-layout> 與 <router-outlet> 的外框元件
// import { LoginGuard } from '@common/guards/login.guard'; // 請依你實際路徑調整

export const DASHBOARD_ROUTES: Routes = [
  {
    path: '',
    component: DashboardComponent,
    children: [{
        path: 'dashboard',
        children: [],
      },
      {
        path: 'element',
        loadChildren: () =>
          import('@pages/element/element.routes').then(
            (m) => m.ELEMENT_ROUTES
          ),
        // canActivate: [LoginGuard],
      },
      // {
        // path: 'element2',
        // loadComponent: () =>
        //   import('@pages/element2/element2.component').then(
        //     (m) => m.Element2Component
        //   ),
        // canActivate: [LoginGuard],
      // },
      // 注意：如果 dashboard 還沒開啟，預設導向要先改指到 'element'，否則會報找不到路由
      { path: '', redirectTo: 'pages', pathMatch: 'full' },
    ],
  },
];