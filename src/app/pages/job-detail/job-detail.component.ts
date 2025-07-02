import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { JobSearchService } from 'src/app/services/jobsearch.service';
import { ApplicationService } from 'src/app/services/application.service';

@Component({
  selector: 'app-job-detail',
  templateUrl: './job-detail.component.html',
  styleUrls: ['./job-detail.component.css']
})

export class JobDetailComponent implements OnInit {
  job: any;
  hasApplied = false;

  constructor(
    private route: ActivatedRoute,
    private jobSearchService: JobSearchService,
    private appService: ApplicationService
  ) {}

  ngOnInit(): void {
    const id = +this.route.snapshot.paramMap.get('id')!;
    this.jobSearchService.getJobById(id).subscribe({
      next: data => this.job = data,
      error: err => console.error('Failed to load job:', err)
    });
  }

  apply(): void {
    const userDetailsString = localStorage.getItem('userDetails');
    if (!userDetailsString) {
      alert('Please log in first');
      return;
    }

    const userId = JSON.parse(userDetailsString).userId;
    this.appService.getSeekerIdByUserId(userId).subscribe({
      next: seekerId => {
        this.appService.applyToJob(this.job.jobId, seekerId).subscribe({
          next: () => {
            alert('Application submitted successfully!');
            this.hasApplied = true;  // ✅ Set flag to true
          },
          error: err => alert('Failed to apply: ' + (err.error.message || 'Unknown error'))
        });
      },
      error: err => alert('Could not identify job seeker.')
    });
  }
}

