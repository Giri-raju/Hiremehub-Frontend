import { Component, OnInit } from '@angular/core';
import { JobseekerService, JobSeekerProfile } from 'src/app/services/jobseeker.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-jobseeker-profile-edit',
  templateUrl: './jobseeker-profile-edit.component.html',
  styleUrls: ['./jobseeker-profile-edit.component.css']
})
export class JobseekerProfileEditComponent implements OnInit {
  profile!: JobSeekerProfile;
  resumeFile: File | null = null;
  loading = false;
  userId: number = 0;

  constructor(private jobseekerService: JobseekerService,private router:Router) {}

  ngOnInit(): void {
    const userDetailsString = localStorage.getItem('userDetails');
    if (userDetailsString) {
      try {
        const userDetails = JSON.parse(userDetailsString);
        this.userId = userDetails.userId;
        this.fetchProfile();
      } catch (e) {
        console.error('Invalid localStorage data:', e);
      }
    }
  }

  fetchProfile(): void {
    this.loading = true;
    this.jobseekerService.getJobSeekerProfile(this.userId).subscribe({
      next: (data) => {
        this.profile = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching profile:', err);
        this.loading = false;
      }
    });
  }

  onFileChange(event: any): void {
    this.resumeFile = event.target.files[0];
  }

  updateProfile(): void {
    const formData = new FormData();
    formData.append('userName', this.profile.userName);
    formData.append('phone', this.profile.phone);
    formData.append('location', this.profile.location);
    formData.append('skills', this.profile.skills);
    formData.append('experienceYears', this.profile.experienceYears.toString());
    if (this.resumeFile) {
      formData.append('resumeFile', this.resumeFile);
    }

    this.jobseekerService.updateJobSeekerProfile(this.userId, formData).subscribe({
      next: () => {
        alert('Profile updated successfully!');
        // this.fetchProfile(); // Refresh data
        this.router.navigate(['/jobseeker-profile']);
      },
      error: (err) => {
        alert('Failed to update profile.');
        console.error(err);
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/jobseeker-profile']);
  }
}
