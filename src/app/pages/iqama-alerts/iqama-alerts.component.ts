import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee.model';

@Component({
  selector: 'app-iqama-alerts',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './iqama-alerts.component.html',
  styleUrls: ['./iqama-alerts.component.css'],
})
export class IqamaAlertsComponent implements OnInit {
  alerts: Employee[] = [];
  loading = true;

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    this.employeeService.getIqamaAlerts().subscribe({
      next: (data) => { this.alerts = data || []; this.loading = false; },
      error: () => { this.loading = false; },
    });
  }

  getDaysUntilExpiry(dateStr: string): number {
    return Math.ceil((new Date(dateStr).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
  }

  getStatusLabel(days: number): string {
    if (days <= 0) return 'منتهية';
    if (days <= 30) return 'حرجة';
    if (days <= 90) return 'تحذير';
    return 'جيدة';
  }

  getStatusClass(days: number): string {
    if (days <= 0) return 'expired';
    if (days <= 30) return 'critical';
    if (days <= 90) return 'warning';
    return 'ok';
  }

  get expiredCount(): number { return this.alerts.filter(e => this.getDaysUntilExpiry(e.iqamaExpiryDate) <= 0).length; }
  get criticalCount(): number { return this.alerts.filter(e => { const d = this.getDaysUntilExpiry(e.iqamaExpiryDate); return d > 0 && d <= 30; }).length; }
  get warningCount(): number { return this.alerts.filter(e => { const d = this.getDaysUntilExpiry(e.iqamaExpiryDate); return d > 30 && d <= 90; }).length; }
}
