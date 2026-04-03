import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { LayoutComponent } from './components/layout/layout.component';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'auth',
    children: [
      {
        path: 'login',
        loadComponent: () =>
          import('./pages/auth/login/login.component').then((m) => m.LoginComponent),
      },
      {
        path: 'register',
        loadComponent: () =>
          import('./pages/auth/register/register.component').then((m) => m.RegisterComponent),
      },
      { path: '', redirectTo: 'login', pathMatch: 'full' },
    ],
  },
  {
    path: '',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./pages/dashboard/dashboard.component').then((m) => m.DashboardComponent),
      },
      {
        path: 'employees',
        loadComponent: () =>
          import('./pages/employees/employees.component').then((m) => m.EmployeesComponent),
      },
      {
        path: 'iqama-alerts',
        loadComponent: () =>
          import('./pages/iqama-alerts/iqama-alerts.component').then((m) => m.IqamaAlertsComponent),
      },
      {
        path: 'end-of-service',
        loadComponent: () =>
          import('./pages/end-of-service/end-of-service.component').then((m) => m.EndOfServiceComponent),
      },
      {
        path: 'payroll',
        loadComponent: () =>
          import('./pages/payroll/payroll.component').then((m) => m.PayrollComponent),
      },
      {
        path: 'attendance',
        loadComponent: () =>
          import('./pages/attendance/attendance.component').then((m) => m.AttendanceComponent),
      },
    ],
  },
  { path: '**', redirectTo: 'dashboard' },
];
