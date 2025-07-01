import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { JobSearchService } from 'src/app/services/jobsearch.service';

@Component({
  selector: 'app-job-search',
  templateUrl: './job-search.component.html',
  styleUrls: ['./job-search.component.css']
})
export class JobSearchComponent implements OnInit {
  jobs: any[] = [];
  keyword: string = '';
  page: number = 0;
  size: number = 6;
  totalPages: number = 0;

  constructor(private jobSearchService: JobSearchService, private router: Router) {}

  ngOnInit(): void {
    this.search();
  }

  search(page: number = 0): void {
    this.page = page;
    this.jobSearchService.searchJobs(this.keyword, page, this.size).subscribe((res: any) => {
      this.jobs = res.content;
      this.totalPages = res.totalPages;
    });
  }

  goToPage(p: number): void {
    if (p >= 0 && p < this.totalPages) {
      this.search(p);
    }
  }

  goToJob(jobId: number): void {
    this.router.navigate(['/jobs', jobId]);
  }
}
