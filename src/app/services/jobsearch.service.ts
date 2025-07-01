import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class JobSearchService {

  private BASE_URL = environment.apiUrl + '/jobseeker-search-service/api/jobs';

  constructor(private http: HttpClient) { }

  searchJobs(keyword: string, page: number, size: number): Observable<any> {
    const params = new HttpParams()
      .set('keyword', keyword || '')
      .set('page', page.toString())
      .set('size', size.toString());

    return this.http.get(`${this.BASE_URL}/search`, { params });
  }

  getJobById(id: number): Observable<any> {
    return this.http.get(`${this.BASE_URL}/${id}`);
  }
}
