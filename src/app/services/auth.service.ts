import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = environment.apiUrl + '/auth-service/api/auth';

  constructor(private http: HttpClient) {}

  login(credentials: { email: string; password: string }): Observable<any> {
    return this.http.post(`${this.baseUrl}/login`, credentials);
  }

  saveToken(token: string): void {
    localStorage.setItem('authToken', token);
  }
  
  getToken(): string | null {
    return localStorage.getItem('authToken');
  }
  
  logout(): void {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userDetails');
  }

  sendOtp(email: String): Observable<any> {
    return this.http.post(`${this.baseUrl}/forgot-password/send-otp`,{email});
  }

  resetPassword(data: {
    email: string;
    otp: string;
    newPassword: string;}): Observable<any> {
    return this.http.put(`${this.baseUrl}/forgot-password/reset-password`, data);
  }

  getUserDetails(): Observable<any> {
    const token = this.getToken(); // reuse your existing method
    const headers = { Authorization: `Bearer ${token}` };
    return this.http.get(`${this.baseUrl}/userDetails`, { headers });
  }
  
}
