import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { LoginModel, User, AuthResponse } from '../models/employee.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly API = 'https://mangeemployeres.onrender.com/api/Auth';
  private readonly TOKEN_KEY = 'hr_token';
  private readonly USER_KEY = 'hr_user';

  private isLoggedIn$ = new BehaviorSubject<boolean>(this.hasToken());

  constructor(private http: HttpClient) {}

  login(data: LoginModel): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.API}/login`, data).pipe(
      tap((res) => {
        const token = res.token || 'authenticated';
        const user: User = {
          id: res.id || 0,
          username: data.username,
          password: '',
          role: res.role || 'user',
        };
        localStorage.setItem(this.TOKEN_KEY, token);
        localStorage.setItem(this.USER_KEY, JSON.stringify(user));
        this.isLoggedIn$.next(true);
      })
    );
  }

  register(data: User): Observable<unknown> {
    return this.http.post(`${this.API}/register`, data);
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    this.isLoggedIn$.next(false);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  getUser(): User | null {
    const u = localStorage.getItem(this.USER_KEY);
    return u ? JSON.parse(u) : null;
  }

  isAuthenticated(): boolean {
    return this.hasToken();
  }

  get isLoggedIn(): Observable<boolean> {
    return this.isLoggedIn$.asObservable();
  }

  private hasToken(): boolean {
    return !!localStorage.getItem(this.TOKEN_KEY);
  }
}
