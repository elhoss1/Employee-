import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models/employee.model';

interface NavItem {
  path: string;
  label: string;
  icon: string;
}

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.css'],
})
export class LayoutComponent implements OnInit {
  sidebarOpen = false;
  user: User | null = null;

  navItems: NavItem[] = [
    { path: '/dashboard', label: 'لوحة التحكم', icon: 'dashboard' },
    { path: '/employees', label: 'إدارة الموظفين', icon: 'people' },
    { path: '/iqama-alerts', label: 'تنبيهات الإقامة', icon: 'warning' },
    { path: '/end-of-service', label: 'نهاية الخدمة', icon: 'calculate' },
    { path: '/payroll', label: 'كشف الرواتب', icon: 'payments' },
    { path: '/attendance', label: 'رفع الحضور', icon: 'upload_file' },
  ];

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.user = this.authService.getUser();
  }

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

  closeSidebar(): void {
    this.sidebarOpen = false;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }

  getUserInitial(): string {
    return this.user?.username?.charAt(0)?.toUpperCase() || 'U';
  }

  getRoleLabel(): string {
    const roles: Record<string, string> = {
      admin: 'مدير النظام',
      hr: 'موارد بشرية',
      manager: 'مدير',
      user: 'مستخدم',
    };
    return roles[this.user?.role || ''] || this.user?.role || 'مستخدم';
  }
}
