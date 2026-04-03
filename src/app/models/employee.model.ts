export interface Employee {
  id: number;
  name: string;
  birthDate: string;
  hireDate: string;
  iqamaExpiryDate: string;
  salary: number;
  vacationDays: number;
}

export interface LoginModel {
  username: string;
  password: string;
}

export interface User {
  id: number;
  username: string;
  password: string;
  role: string;
}

export interface AuthResponse {
  token?: string;
  id?: number;
  username?: string;
  role?: string;
}

export interface PayrollRecord {
  employeeId?: number;
  employeeName?: string;
  baseSalary?: number;
  salary?: number;
  deductions?: number;
  additions?: number;
  attendanceBonus?: number;
  netSalary?: number;
  month?: number;
  year?: number;
  [key: string]: unknown;
}

export interface EndOfServiceResult {
  employeeId?: number;
  employeeName?: string;
  yearsOfService?: number;
  totalAmount?: number;
  [key: string]: unknown;
}
