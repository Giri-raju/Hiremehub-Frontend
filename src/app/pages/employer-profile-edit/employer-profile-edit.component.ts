import { Component, OnInit } from '@angular/core';
import { EmployerProfile, EmployerService } from 'src/app/services/employer.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-employer-profile-edit',
  templateUrl: './employer-profile-edit.component.html',
  styleUrls: ['./employer-profile-edit.component.css']
})
export class EmployerProfileEditComponent implements OnInit {
  profile!: EmployerProfile;
  userId: number = 0;
  loading = false;

  constructor(private employerService: EmployerService, private router: Router) {}

  ngOnInit(): void {
    const userDetails = localStorage.getItem('userDetails');
    if (userDetails) {
      try {
        const parsed = JSON.parse(userDetails);
        this.userId = parsed.userId;
        this.fetchProfile();
      } catch (e) {
        console.error('Failed to parse userDetails:', e);
      }
    }
  }

  fetchProfile(): void {
    this.loading = true;
    this.employerService.getEmployerProfile(this.userId).subscribe({
      next: (data) => {
        this.profile = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Failed to fetch profile', err);
        this.loading = false;
      }
    });
  }

  updateProfile(): void {
    this.employerService.updateEmployerProfile(this.userId, this.profile).subscribe({
      next: () => {
        alert('Profile updated successfully!');
        this.router.navigate(['/employer-profile']);
      },
      error: (err) => {
        alert('Failed to update profile.');
        console.error(err);
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/employer-profile']);
  }
}
