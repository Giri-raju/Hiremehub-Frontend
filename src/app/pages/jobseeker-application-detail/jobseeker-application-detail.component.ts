import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Application } from 'src/app/models/application';
import { ApplicationService } from 'src/app/services/application.service';

@Component({
  selector: 'app-jobseeker-application-detail',
  templateUrl: './jobseeker-application-detail.component.html',
  styleUrls: ['./jobseeker-application-detail.component.css']
})
export class JobseekerApplicationDetailComponent implements OnInit {
  application!: Application;
  isLoading = true;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private applicationService: ApplicationService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.applicationService.getApplicationById(+id).subscribe({
        next: data => {
          this.application = data;
          this.isLoading = false;
        },
        error: err => {
          console.error('Error fetching application:', err);
          this.errorMessage = 'Unable to load application details.';
          this.isLoading = false;
        }
      });
    }
  }
}
