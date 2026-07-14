import { Routes } from '@angular/router';

import { authGuard } from '@core/guards/auth-guard';
import { guestGuard } from '@core/guards/guest-guard';


export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'login',
  },

  {
    path: 'login',
    canActivate: [guestGuard],
    loadComponent: () =>
      import('@features/auth/pages/login/login').then((m) => m.Login),
  },

  {
    path: 'app',
    canActivate: [authGuard],
    loadComponent: () =>
      import('@layouts/main-layout/main-layout').then(
        (m) => m.MainLayout,
      ),


    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'dashboard',
      },

      {
        path: 'dashboard',
        loadComponent: () =>
          import('@features/dashboard/pages/home/home').then(
            (m) => m.Home,
          ),
      },
    ],
  },

  {
    path: '**',
    redirectTo: 'login',
  },
];
