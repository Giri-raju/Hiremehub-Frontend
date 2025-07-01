import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Application } from '../models/application';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApplicationService {
  private baseUrl = environment.apiUrl + '/jobseeker-application-service/api/applications';

  constructor(private http: HttpClient) {}

  getApplicationsBySeekerId(seekerId: number): Observable<Application[]> {
    return this.http.get<Application[]>(`${this.baseUrl}/seeker/${seekerId}`);
  }

  getApplicationById(applicationId: number): Observable<Application> {
    return this.http.get<Application>(`${this.baseUrl}/${applicationId}`);
  }

  getSeekerIdByUserId(userId: number): Observable<number> {
    return this.http.get<number>(`${this.baseUrl}/seeker/user/${userId}`);
  }

  getApplicationsByJobId(jobId: number): Observable<Application[]> {
    return this.http.get<Application[]>(`${this.baseUrl}/job/${jobId}`);
  }

  updateApplicationStatus(applicationId: number, status: string): Observable<any> {
    return this.http.put(`${this.baseUrl}/${applicationId}/status?status=${status}`, {});
  }
  
  applyToJob(jobId: number, seekerId: number): Observable<any> {
    return this.http.post(`${this.baseUrl}`, { jobId, seekerId });
  }
  
}
