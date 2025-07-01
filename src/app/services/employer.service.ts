import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

export interface EmployerProfile {
  employerId: number;
  userId: number;
  companyName: string;
  companyDescription: string;
  companyLocation: string;
  contactPerson: string;
  phone: string;
}

@Injectable({
  providedIn: 'root',
})
export class EmployerService {
  private baseUrl = environment.apiUrl + '/employer-service/api/employers';

  constructor(private http: HttpClient) {}

  getEmployerProfile(userId: number): Observable<EmployerProfile> {
    const url = `${this.baseUrl}/${userId}/details`;
    return this.http.get<EmployerProfile>(url);
  }

  updateEmployerProfile(userId: number, profileData: EmployerProfile): Observable<any> {
    const url = `${this.baseUrl}/${userId}`;
    return this.http.put(url, profileData);
  }
  
}
