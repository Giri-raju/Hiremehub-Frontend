import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApplicationService } from 'src/app/services/application.service';
import { Application } from 'src/app/models/application';
import { ResumedownloadService } from 'src/app/services/resumedownload.service';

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
    private service: ApplicationService,
    private resumeService: ResumedownloadService
  ) {}

  ngOnInit(): void {
    const jobIdParam: string | null = this.route.snapshot.paramMap.get('jobId');
    if (jobIdParam !== null) {
      this.jobId = Number(jobIdParam);

      this.service.getApplicationsByJobId(this.jobId).subscribe({
        next: (data: Application[]) => {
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
      next: () => window.location.reload(),
      error: () => window.location.reload()
    });
  }

  downloadResume(seekerId: number, seekerName: string): void {
    const sanitizedFileName = seekerName.trim().replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_]/g, '');
    const filename = `resume_${sanitizedFileName}.pdf`;
  
    this.resumeService.getResume(seekerId).subscribe({
      next: (blob) => {
        this.resumeService.triggerDownload(blob, filename);
      },
      error: (err) => {
        console.error('Resume download failed:', err);
        alert('Unable to download resume.');
      }
    });
  }
  
}
