import { Routes } from '@angular/router';
import { AuthLayoutComponent } from './core/components/auth-layout/auth-layout.component';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { DashboardComponent } from './features/dashboard/pages/dashboard/dashboard.component';
import { PlaceholderComponent } from './core/components/placeholder/placeholder.component';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'organization', loadChildren: () => import('./features/organization/organization.module').then(m => m.OrganizationModule) },
      { path: 'production', component: PlaceholderComponent },
      { path: 'inventory', component: PlaceholderComponent },
      { path: 'procurement', component: PlaceholderComponent },
      { path: 'sales', component: PlaceholderComponent },
      { path: 'hr', component: PlaceholderComponent },
    ]
  },
  {
    path: '',
    component: AuthLayoutComponent,
    children: [
      {
        path: 'login',
        loadChildren: () => import('./features/auth/auth.module').then(m => m.AuthModule)
      }
    ]
  },
  { path: '**', redirectTo: 'dashboard' }
];
