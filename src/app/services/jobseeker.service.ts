import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

export interface JobSeekerProfile {
  seekerId: number;
  userId: number;
  userName: string;
  phone: string;
  location: string;
  resumeFile: string;  // base64-encoded string coming from byte[]
  skills: string;
  experienceYears: number;
}


@Injectable({
  providedIn: 'root'
})

export class JobseekerService {
  
  private baseUrl = environment.apiUrl + '/jobseeker-profile/api/jobseeker';

  constructor(private http: HttpClient) {}

  getJobSeekerProfile(userId: number): Observable<JobSeekerProfile> {
    const url = `${this.baseUrl}/profile/${userId}`;
    return this.http.get<JobSeekerProfile>(url);
  }
  
  updateJobSeekerProfile(userId: number, formData: FormData): Observable<any> {
    const url = `${this.baseUrl}/profile/${userId}`;
    return this.http.put(url, formData);
  }
  
}
