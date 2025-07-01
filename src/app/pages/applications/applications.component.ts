import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApplicationService } from 'src/app/services/application.service';
import { Application } from 'src/app/models/application';

@Component({
  selector: 'app-applications',
  templateUrl: './applications.component.html',
  styleUrls: ['./applications.component.css'],
})
export class ApplicationsComponent implements OnInit {
  jobId!: number;
  applications: Application[] = [];

  constructor(
    private route: ActivatedRoute,
    private service: ApplicationService
  ) {}

  ngOnInit(): void {
    const jobIdParam: string | null = this.route.snapshot.paramMap.get('jobId');
    console.log('Route param:', jobIdParam);

    if (jobIdParam !== null) {
      this.jobId = Number(jobIdParam);
      console.log('Parsed jobId:', this.jobId);

      this.service.getApplicationsByJobId(this.jobId).subscribe({
        next: (data: Application[]) => {
          console.log('Applications received:', data);
          this.applications = data;
        },
        error: (err: any) => {
          console.error('API error:', err);
        }
      });
    } else {
      console.warn('No jobId found in route parameters.');
    }
  }

  updateStatus(applicationId: number, status: string): void {
    this.service.updateApplicationStatus(applicationId, status).subscribe({
      next: () => {
        window.location.reload();
      },
      error: (err) => {
        window.location.reload();
      }
    });
  }
  
}
