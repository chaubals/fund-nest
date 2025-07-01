import { Routes } from '@angular/router';
import { MasterComponent } from './components/master/master.component';
import { LayoutComponent } from './components/layout/layout.component';
import { LoginComponent } from './components/login/login.component';
import path from 'path';
import { authGuard } from './services/auth.guard';

export const routes: Routes = [//Angular routes are objects
  //Default component: login
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  //Login path
  {
    path: 'login',
    component: LoginComponent,
    canActivate: [authGuard], //guard to protect the routes before loggin in
  },
  {
    path: '',
    component: LayoutComponent,
    children: [ //children will be all the other pages in the application AFTER logging in
      {
        path: 'master',
        component: MasterComponent,
      },
    ]
  }
];
