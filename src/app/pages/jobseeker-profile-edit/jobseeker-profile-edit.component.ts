import { Component, OnInit } from '@angular/core';
import { JobseekerService, JobSeekerProfile } from 'src/app/services/jobseeker.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-jobseeker-profile-edit',
  templateUrl: './jobseeker-profile-edit.component.html',
  styleUrls: ['./jobseeker-profile-edit.component.css']
})
export class JobseekerProfileEditComponent implements OnInit {
  editJobseekerForm!: FormGroup;
  resumeFile: File | null = null;
  loading = false;
  userId: number = 0;

  constructor(private fb: FormBuilder, private jobseekerService: JobseekerService, private router: Router) {}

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
        this.editJobseekerForm = this.fb.group({
          userName: [data.userName, Validators.required],
          phone: [data.phone, [Validators.required, Validators.pattern('^[0-9]{10}$')]],
          location: [data.location, Validators.required],
          skills: [data.skills, Validators.required],
          experienceYears: [data.experienceYears, [Validators.required, Validators.min(0)]]
        });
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
    this.editJobseekerForm.markAllAsTouched();  // ← This does the trick
    console.log(this.editJobseekerForm.value, this.editJobseekerForm.invalid);
    if (this.editJobseekerForm.invalid) {
      
      alert('Please enter valid details!');
      return;
    }
  
    const formData = new FormData();
    const formValue = this.editJobseekerForm.value;
  
    formData.append('userName', formValue.userName);
    formData.append('phone', formValue.phone);
    formData.append('location', formValue.location);
    formData.append('skills', formValue.skills);
    formData.append('experienceYears', formValue.experienceYears.toString());
    if (this.resumeFile) {
      formData.append('resumeFile', this.resumeFile);
    }
  
    this.jobseekerService.updateJobSeekerProfile(this.userId, formData).subscribe({
      next: () => {
        alert('Profile updated successfully!');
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
