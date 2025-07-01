import { Component, OnInit } from '@angular/core';
import { ApplicationService } from 'src/app/services/application.service'; // adjust path as needed
import { Router } from '@angular/router';

@Component({
  selector: 'app-jobseeker-applications',
  templateUrl: './jobseeker-applications.component.html',
  styleUrls: ['./jobseeker-applications.component.css']
})
export class JobseekerApplicationsComponent implements OnInit {
  applications: any[] = [];

  constructor(
    private applicationService: ApplicationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const userDetailsString = localStorage.getItem('userDetails');
    if (userDetailsString) {
      try {
        const userDetails = JSON.parse(userDetailsString);
        const userId = userDetails.userId;
  
        this.applicationService.getSeekerIdByUserId(userId).subscribe({
          next: (seekerId: number) => this.loadMyApplications(seekerId),
          error: (err) => console.error('Failed to resolve seekerId:', err)
        });
      } catch (e) {
        console.error('Invalid userDetails in localStorage:', e);
      }
    }
  }
  

  loadMyApplications(seekerId: number): void {
    this.applicationService.getApplicationsBySeekerId(seekerId).subscribe({
      next: (apps) => this.applications = apps,
      error: (err) => console.error('Failed to fetch applications:', err)
    });
  }
  

  viewJob(jobId: number): void {
    this.router.navigate(['/jobs', jobId]);
  }
}

