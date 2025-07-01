import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { JobPostEditService } from 'src/app/services/job-post-edit.service';

@Component({
  selector: 'app-my-jobs',
  templateUrl: './my-jobs.component.html',
  styleUrls: ['./my-jobs.component.css']
})
export class MyJobsComponent implements OnInit {
  jobs: any[] = [];
  employerId: number | null = null;
  isEmployerLoaded = false;

  constructor(private jobPostService: JobPostEditService, private router: Router) {}

  ngOnInit(): void {
    const userDetailsString = localStorage.getItem('userDetails');
    if (userDetailsString) {
      try {
        const userDetails = JSON.parse(userDetailsString);
        const userId = userDetails.userId;
        this.jobPostService.getEmployerIdByUserId(userId).subscribe({
          next: employerId => {
            this.employerId = employerId;
            this.isEmployerLoaded = true;
            this.loadJobs(); // Only call after employerId is loaded
          },
          error: err => {
            console.error('Failed to retrieve employerId:', err);
          }
        });
      } catch (e) {
        console.error('Invalid JSON in userDetails:', e);
      }
    } else {
      console.warn('userDetails not found in localStorage');
    }
  }

  loadJobs(): void {
    if (!this.employerId) return;
    this.jobPostService.getJobsByEmployer(this.employerId).subscribe({
      next: (data) => this.jobs = data,
      error: (err) => console.error('Error loading jobs:', err)
    });
  }
  

  deleteJob(jobId: number): void {
    this.jobPostService.deleteJob(jobId).subscribe({
      next: () => {
        alert('Job deleted successfully!');
        window.location.reload(); // full page refresh
      },
      error: err => {
        window.location.reload();
      }
    });
  }
  
  toggleStatus(job: any): void {
    const newStatus = job.status === 'active' ? 'inactive' : 'active';
    this.jobPostService.changeStatus(job.jobId, newStatus).subscribe(() => this.loadJobs());
  }
}
