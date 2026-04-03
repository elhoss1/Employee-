import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee.model';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})
export class DashboardComponent implements OnInit {
  employees: Employee[] = [];
  alerts: Employee[] = [];
  loading = true;
  username = '';
  today = new Date();

  stats = {
    total: 0,
    alerts: 0,
    avgSalary: 0,
    newThisMonth: 0,
  };

  constructor(
    private employeeService: EmployeeService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.username = this.authService.getUser()?.username || 'المستخدم';
    this.loadData();
  }

  loadData(): void {
    this.loading = true;
    this.employeeService.getAll().subscribe({
      next: (data) => {
        this.employees = data || [];
        this.stats.total = this.employees.length;
        const totalSalary = this.employees.reduce((s, e) => s + (e.salary || 0), 0);
        this.stats.avgSalary = this.employees.length
          ? Math.round(totalSalary / this.employees.length)
          : 0;
        const now = new Date();
        this.stats.newThisMonth = this.employees.filter((e) => {
          const d = new Date(e.hireDate);
          return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
        }).length;
        this.loading = false;
      },
      error: () => { this.loading = false; },
    });

    this.employeeService.getIqamaAlerts().subscribe({
      next: (data) => {
        this.alerts = data || [];
        this.stats.alerts = this.alerts.length;
      },
    });
  }

  getRecentEmployees(): Employee[] {
    return this.employees.slice(0, 5);
  }

  getDaysUntilExpiry(dateStr: string): number {
    const diff = new Date(dateStr).getTime() - Date.now();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  }

  getAlertClass(days: number): string {
    if (days <= 0) return 'expired';
    if (days <= 30) return 'critical';
    if (days <= 90) return 'warning';
    return 'ok';
  }
}
