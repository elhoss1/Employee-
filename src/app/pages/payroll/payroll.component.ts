import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../../services/employee.service';
import { PayrollRecord } from '../../models/employee.model';

@Component({
  selector: 'app-payroll',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './payroll.component.html',
  styleUrls: ['./payroll.component.css'],
})
export class PayrollComponent implements OnInit {
  payrollRecords: PayrollRecord[] = [];
  loading = false;
  generating = false;
  errorMessage = '';
  successMessage = '';

  selectedMonth: number = new Date().getMonth() + 1;
  selectedYear: number = new Date().getFullYear();

  months = [
    { value: 1, label: 'يناير' }, { value: 2, label: 'فبراير' },
    { value: 3, label: 'مارس' }, { value: 4, label: 'أبريل' },
    { value: 5, label: 'مايو' }, { value: 6, label: 'يونيو' },
    { value: 7, label: 'يوليو' }, { value: 8, label: 'أغسطس' },
    { value: 9, label: 'سبتمبر' }, { value: 10, label: 'أكتوبر' },
    { value: 11, label: 'نوفمبر' }, { value: 12, label: 'ديسمبر' },
  ];

  years: number[] = [];

  constructor(private employeeService: EmployeeService) {
    const currentYear = new Date().getFullYear();
    for (let y = currentYear - 2; y <= currentYear + 1; y++) {
      this.years.push(y);
    }
  }

  ngOnInit(): void {
    this.loadPayroll();
  }

  loadPayroll(): void {
    this.loading = true;
    this.employeeService.getPayroll().subscribe({
      next: (data) => { this.payrollRecords = data || []; this.loading = false; },
      error: () => { this.loading = false; },
    });
  }

  generatePayroll(): void {
    this.generating = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.employeeService.generatePayroll(this.selectedMonth, this.selectedYear).subscribe({
      next: (res: any) => {
        this.generating = false;
        this.successMessage = res.message;
        this.loadPayroll();
        setTimeout(() => (this.successMessage = ''), 4000);
      },
      error: (err) => {
        this.generating = false;
        this.errorMessage = err?.error?.message || 'فشل توليد كشف الرواتب';
      },
    });
  }

  getMonthLabel(month: number): string {
    return this.months.find((m) => m.value === month)?.label || '';
  }

  getTotalSalaries(): number {
    return this.payrollRecords.reduce((s, r) => s + (r.netSalary || r.salary || 0), 0);
  }
}
