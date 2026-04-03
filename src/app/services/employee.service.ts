import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Employee, PayrollRecord, EndOfServiceResult } from '../models/employee.model';

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private readonly API = 'https://mangeemployeres.onrender.com/api/Employees';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Employee[]> {
    return this.http.get<Employee[]>(this.API);
  }

  getById(id: number): Observable<Employee> {
    return this.http.get<Employee>(`${this.API}/${id}`);
  }

  create(employee: Omit<Employee, 'id'>): Observable<Employee> {
    return this.http.post<Employee>(this.API, { ...employee, id: 0 });
  }

  update(id: number, employee: Employee): Observable<Employee> {
    return this.http.put<Employee>(`${this.API}/${id}`, employee);
  }

  delete(id: number): Observable<unknown> {
    return this.http.delete(`${this.API}/${id}`);
  }

  getIqamaAlerts(): Observable<Employee[]> {
    return this.http.get<Employee[]>(`${this.API}/alerts/iqama`);
  }

  getEndOfService(id: number): Observable<EndOfServiceResult> {
    return this.http.get<EndOfServiceResult>(`${this.API}/endofservice/${id}`);
  }

  uploadAttendance(file: File): Observable<unknown> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post(`${this.API}/upload-attendance`, formData);
  }

  generatePayroll(month: number, year: number): Observable<unknown> {
    const params = new HttpParams()
      .set('month', month.toString())
      .set('year', year.toString());
    return this.http.post(`${this.API}/generate-payroll`, null, { params });
  }

  getPayroll(): Observable<PayrollRecord[]> {
    return this.http.get<PayrollRecord[]>(`${this.API}/payroll`);
  }
}
