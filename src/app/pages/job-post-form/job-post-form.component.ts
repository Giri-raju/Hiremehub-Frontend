import { Component, OnInit } from '@angular/core';
import { JobPostEditService } from 'src/app/services/job-post-edit.service';

@Component({
  selector: 'app-job-post-form',
  templateUrl: './job-post-form.component.html',
  styleUrls: ['./job-post-form.component.css']
})
export class JobPostFormComponent implements OnInit {
  job: any = {
    jobTitle: '',
    jobDescription: '',
    location: '',
    salary: null,
    skillsRequired: '',
    jobType: 'full_time',
    status: 'active',
    employerId: 1,
  };

  isEmployerLoaded = false;

  constructor(private jobPostService: JobPostEditService) {}

  ngOnInit(): void {
    const userDetailsString = localStorage.getItem('userDetails');
    console.log('userDetails raw:', userDetailsString);
  
    if (userDetailsString) {
      try {
        const userDetails = JSON.parse(userDetailsString);
        const userId = userDetails.userId;
        console.log('Parsed userId:', userId);
  
        this.jobPostService.getEmployerIdByUserId(userId).subscribe({
          next: employerId => {
            console.log('Fetched employerId:', employerId);
            this.job.employerId = employerId;
            this.isEmployerLoaded = true;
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
  

  submitJob(): void {
    console.log('Submitting job…');
    console.log('Job payload:', this.job);
    if (!this.isEmployerLoaded || !this.job.employerId) {
      alert('Employer info not yet loaded!');
      return;
    }

    this.jobPostService.postJob(this.job).subscribe({
      next: () => {
        alert('Job posted successfully!');
        this.resetForm();
      },
      error: err => {
        console.error('Error posting job:', err);
        alert('Failed to post the job.');
      }
    });
  }

  resetForm(): void {
    this.job = {
      jobTitle: '',
      jobDescription: '',
      location: '',
      salary: null,
      skillsRequired: '',
      jobType: 'FULL_TIME',
      status: 'ACTIVE',
      employerId: this.job.employerId // Keep this pre-filled
    };
  }
}
