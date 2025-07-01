import { Component, OnInit } from '@angular/core';
import {
  EmployerService,
  EmployerProfile,
} from 'src/app/services/employer.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-employer-profile',
  templateUrl: './employer-profile.component.html',
  styleUrls: ['./employer-profile.component.css'],
})
export class EmployerProfileComponent implements OnInit {
  profile!: EmployerProfile;
  loading = true;

  constructor(private employerService: EmployerService,private router:Router) {}

  ngOnInit(): void {
    const userDetailsString = localStorage.getItem('userDetails');
    if (userDetailsString) {
      try {
        const userDetails = JSON.parse(userDetailsString);
        const userId = userDetails.userId;

        this.employerService.getEmployerProfile(userId).subscribe({
          next: (profile) => {
            this.profile = profile;
            this.loading = false;
          },
          error: (err) => {
            console.error('Failed to fetch employer profile', err);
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
    // Navigate or open modal to edit profile
    this.router.navigate(['/employer-profile-edit']);
  }
}
