import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class JobPostEditService {
  private baseUrl = environment.apiUrl + '/jobposting-service/api/jobpost';

  constructor(private http: HttpClient) {}

  // Get employerId from userId
  getEmployerIdByUserId(userId: number): Observable<number> {
    console.log(`Calling: ${this.baseUrl}/by-user/${userId}`);
    return this.http.get<number>(`${this.baseUrl}/by-user/${userId}`);
  }

  // Create a new job
  postJob(job: any): Observable<any> {
    return this.http.post(`${this.baseUrl}`, job);
  }

  // Get jobs for an employer
  getJobsByEmployer(employerId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/${employerId}`);
  }

  // Update job
  updateJob(jobId: number, job: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/${jobId}`, job);
  }

  // Delete job
  deleteJob(jobId: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${jobId}`);
  }
  

  // Change job status
  changeStatus(jobId: number, status: string): Observable<any> {
    return this.http.patch(`${this.baseUrl}/${jobId}/status?status=${status}`, {});
  }
}
