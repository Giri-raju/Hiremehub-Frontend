import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class RegistrationService {

  private BASE_URL = environment.apiUrl + '/auth-service/api/auth';

  constructor(private http: HttpClient) { }

  registerJobSeeker(formData: FormData): Observable<any> {
    return this.http.post(`${this.BASE_URL}/register-jobseeker`, formData);
  }

  registerEmployer(data: any): Observable<any> {
    return this.http.post(`${this.BASE_URL}/register-employer`, data);
  }
  
}
