import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee.model';

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './employees.component.html',
  styleUrls: ['./employees.component.css'],
})
export class EmployeesComponent implements OnInit {
  employees: Employee[] = [];
  filteredEmployees: Employee[] = [];
  loading = true;
  saving = false;
  deleting: number | null = null;
  searchQuery = '';

  showModal = false;
  isEditMode = false;
  selectedId: number | null = null;

  employeeForm: FormGroup;
  errorMessage = '';
  successMessage = '';

  constructor(private fb: FormBuilder, private employeeService: EmployeeService) {
    this.employeeForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      birthDate: ['', Validators.required],
      hireDate: ['', Validators.required],
      iqamaExpiryDate: ['', Validators.required],
      salary: [0, [Validators.required, Validators.min(0)]],
      vacationDays: [0, [Validators.required, Validators.min(0)]],
    });
  }

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.loading = true;
    this.employeeService.getAll().subscribe({
      next: (data) => {
        this.employees = data || [];
        this.applyFilter();
        this.loading = false;
      },
      error: () => { this.loading = false; },
    });
  }

  applyFilter(): void {
    const q = this.searchQuery.toLowerCase().trim();
    this.filteredEmployees = q
      ? this.employees.filter((e) => e.name?.toLowerCase().includes(q))
      : [...this.employees];
  }

  onSearch(event: Event): void {
    this.searchQuery = (event.target as HTMLInputElement).value;
    this.applyFilter();
  }

  openAddModal(): void {
    this.isEditMode = false;
    this.selectedId = null;
    this.employeeForm.reset({ salary: 0, vacationDays: 0 });
    this.errorMessage = '';
    this.showModal = true;
  }

  openEditModal(emp: Employee): void {
    this.isEditMode = true;
    this.selectedId = emp.id;
    this.employeeForm.patchValue({
      name: emp.name,
      birthDate: this.formatDate(emp.birthDate),
      hireDate: this.formatDate(emp.hireDate),
      iqamaExpiryDate: this.formatDate(emp.iqamaExpiryDate),
      salary: emp.salary,
      vacationDays: emp.vacationDays,
    });
    this.errorMessage = '';
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.employeeForm.reset();
  }

  onSubmit(): void {
    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    }
    this.saving = true;
    this.errorMessage = '';

    const formValue = this.employeeForm.value;

    if (this.isEditMode && this.selectedId !== null) {
      const updated: Employee = { id: this.selectedId, ...formValue };
      this.employeeService.update(this.selectedId, updated).subscribe({
        next: () => {
          this.saving = false;
          this.successMessage = 'تم تحديث بيانات الموظف بنجاح';
          this.closeModal();
          this.loadEmployees();
          setTimeout(() => (this.successMessage = ''), 3000);
        },
        error: (err) => {
          this.saving = false;
          this.errorMessage = err?.error?.message || 'فشل تحديث البيانات';
        },
      });
    } else {
      this.employeeService.create(formValue).subscribe({
        next: () => {
          this.saving = false;
          this.successMessage = 'تم إضافة الموظف بنجاح';
          this.closeModal();
          this.loadEmployees();
          setTimeout(() => (this.successMessage = ''), 3000);
        },
        error: (err) => {
          this.saving = false;
          this.errorMessage = err?.error?.message || 'فشل إضافة الموظف';
        },
      });
    }
  }

  deleteEmployee(id: number): void {
    if (!confirm('هل أنت متأكد من حذف هذا الموظف؟')) return;
    this.deleting = id;
    this.employeeService.delete(id).subscribe({
      next: (res: any) => {
        this.deleting = null;
        this.successMessage = res.message;
        this.loadEmployees();
        setTimeout(() => (this.successMessage = ''), 3000);
      },
      error: (err) => {
        this.deleting = null;
        this.errorMessage = err?.error?.message || 'فشل حذف الموظف';
      },
    });
  }

  formatDate(dateStr: string): string {
    if (!dateStr) return '';
    return dateStr.split('T')[0];
  }

  get f() { return this.employeeForm.controls; }
}
