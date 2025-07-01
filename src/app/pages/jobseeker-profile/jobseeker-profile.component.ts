import { Component, OnInit } from '@angular/core';
import {
  JobSeekerProfile,
  JobseekerService,
} from 'src/app/services/jobseeker.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-jobseeker-profile',
  templateUrl: './jobseeker-profile.component.html',
  styleUrls: ['./jobseeker-profile.component.css'],
})
export class JobseekerProfileComponent implements OnInit {
  profile!: JobSeekerProfile;
  loading = true;

  constructor(private jobseekerService: JobseekerService,
              private router: Router) {}

  ngOnInit(): void {
    const userDetailsString = localStorage.getItem('userDetails');
    if (userDetailsString) {
      try {
        const userDetails = JSON.parse(userDetailsString);
        const userId = userDetails.userId;

        this.jobseekerService.getJobSeekerProfile(userId).subscribe({
          next: (profile: JobSeekerProfile) => {
            this.profile = profile;
            this.loading = false;
          },
          error: (err) => {
            console.error('Failed to fetch profile', err);
            this.loading = false;
          },
        });
      } catch (error) {
        console.error('Invalid userDetails format in localStorage', error);
        this.loading = false;
      }
    } else {
      console.warn('No userDetails found in localStorage');
      this.loading = false;
    }
  }

  goToEdit(): void {
    // Route to edit component or open modal
    this.router.navigate(['/jobseeker-profile-edit']);
  }
}
