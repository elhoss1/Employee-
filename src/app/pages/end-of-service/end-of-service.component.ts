import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../../services/employee.service';
import { Employee, EndOfServiceResult } from '../../models/employee.model';

@Component({
  selector: 'app-end-of-service',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './end-of-service.component.html',
  styleUrls: ['./end-of-service.component.css'],
})
export class EndOfServiceComponent implements OnInit {
  employees: Employee[] = [];
  selectedEmployeeId: number | null = null;
  result: EndOfServiceResult | null = null;
  loading = false;
  loadingEmployees = true;
  errorMessage = '';

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    this.employeeService.getAll().subscribe({
      next: (data) => { this.employees = data || []; this.loadingEmployees = false; },
      error: () => { this.loadingEmployees = false; },
    });
  }

  calculate(): void {
    if (!this.selectedEmployeeId) return;
    this.loading = true;
    this.errorMessage = '';
    this.result = null;

    this.employeeService.getEndOfService(this.selectedEmployeeId).subscribe({
      next: (data) => { this.result = data; this.loading = false; },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err?.error?.message || 'فشل حساب نهاية الخدمة';
      },
    });
  }

  getSelectedEmployee(): Employee | undefined {
    return this.employees.find((e) => e.id === Number(this.selectedEmployeeId));
  }

  getResultKeys(): string[] {
    if (!this.result) return [];
    return Object.keys(this.result);
  }

  getLabel(key: string): string {
    const labels: Record<string, string> = {
      employeeId: 'رقم الموظف',
      employeeName: 'اسم الموظف',
      yearsOfService: 'سنوات الخدمة',
      baseSalary: 'الراتب الأساسي',
      endOfServiceAmount: 'مبلغ نهاية الخدمة',
      totalAmount: 'الإجمالي المستحق',
      vacationBalance: 'رصيد الإجازات',
      vacationAmount: 'قيمة الإجازات',
    };
    return labels[key] || key;
  }

  formatValue(key: string, value: unknown): string {
    if (value === null || value === undefined) return '-';
    const moneyKeys = ['baseSalary', 'endOfServiceAmount', 'totalAmount', 'vacationAmount'];
    if (moneyKeys.includes(key)) {
      return Number(value).toLocaleString('ar-SA') + ' ر.س';
    }
    if (key === 'yearsOfService') return value + ' سنة';
    if (key === 'vacationBalance') return value + ' يوم';
    return String(value);
  }
}
