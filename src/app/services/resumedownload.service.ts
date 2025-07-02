import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ResumedownloadService {

  private readonly baseUrl = environment.apiUrl + '/jobseeker-service/api/jobseekers';

  constructor(private http: HttpClient) {}

  // Fetch the resume as a Blob from backend
  getResume(seekerId: number): Observable<Blob> {
    const url = `${this.baseUrl}/${seekerId}/resume`;
    return this.http.get(url, { responseType: 'blob' });
  }

  // Utility to trigger download
  triggerDownload(blob: Blob, filename: string): void {
    const link = document.createElement('a');
    const url = window.URL.createObjectURL(blob);
    link.href = url;
    link.download = filename;
    link.click();
    window.URL.revokeObjectURL(url);
  }
}
