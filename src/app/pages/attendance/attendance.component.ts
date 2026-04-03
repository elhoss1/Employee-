import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-attendance',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './attendance.component.html',
  styleUrls: ['./attendance.component.css'],
})
export class AttendanceComponent {
  selectedFile: File | null = null;
  uploading = false;
  successMessage = '';
  errorMessage = '';
  isDragging = false;

  constructor(private employeeService: EmployeeService) {}

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.setFile(input.files[0]);
    }
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    this.isDragging = true;
  }

  onDragLeave(): void {
    this.isDragging = false;
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.isDragging = false;
    const files = event.dataTransfer?.files;
    if (files && files.length > 0) {
      this.setFile(files[0]);
    }
  }

  setFile(file: File): void {
    const allowed = ['.xlsx', '.xls', '.csv'];
    const ext = '.' + file.name.split('.').pop()?.toLowerCase();
    if (!allowed.includes(ext)) {
      this.errorMessage = 'يُسمح فقط بملفات Excel (.xlsx, .xls) أو CSV';
      this.selectedFile = null;
      return;
    }
    this.selectedFile = file;
    this.errorMessage = '';
    this.successMessage = '';
  }

  removeFile(): void {
    this.selectedFile = null;
    this.errorMessage = '';
    this.successMessage = '';
  }

  uploadFile(): void {
    if (!this.selectedFile) return;
    this.uploading = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.employeeService.uploadAttendance(this.selectedFile).subscribe({
      next: (res: any) => {
        this.uploading = false;
        this.successMessage = res.message;
        this.selectedFile = null;
        console.log("done");

      },
      error: (err) => {
        this.uploading = false;
        this.errorMessage = err?.error?.message || 'فشل رفع الملف. تأكد من صحة التنسيق.';
      },
    });
  }

  formatFileSize(bytes: number): string {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  }
}
