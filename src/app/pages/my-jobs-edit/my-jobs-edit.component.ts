import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { JobPostEditService } from 'src/app/services/job-post-edit.service';

@Component({
  selector: 'app-my-jobs-edit', 
  templateUrl: './my-jobs-edit.component.html', 
  styleUrls: ['./my-jobs-edit.component.css'] 
})
export class MyJobsEditComponent implements OnInit {
  jobId!: number;
  job: any;

  constructor(
    private route: ActivatedRoute,
    private jobPostService: JobPostEditService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.jobId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadJob();
  }

  loadJob() {
    this.jobPostService.getJobsByEmployer(1).subscribe(jobs => {
      this.job = jobs.find((j: any) => j.jobId === this.jobId);
      console.log('Loaded job:', this.job);
    });
  }

  updateJob() {
    this.jobPostService.updateJob(this.jobId, this.job).subscribe(() => {
      alert('Job updated successfully!');
      this.router.navigate(['/employer-jobs']);
    });
  }
}
