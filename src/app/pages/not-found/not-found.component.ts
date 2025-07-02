import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-not-found',
  templateUrl: './not-found.component.html',
  styleUrls: ['./not-found.component.css']
})
export class NotFoundComponent {

  constructor(private router: Router) {}

  goHome(): void {
    const userDetailsString = localStorage.getItem('userDetails');

    if (userDetailsString) {
      try {
        const userDetails = JSON.parse(userDetailsString);
        const userType = userDetails.userType?.toLowerCase();

        switch (userType) {
          case 'employer':
            this.router.navigate(['/employer-home']);
            break;
          case 'job_seeker':
            this.router.navigate(['/jobseeker-home']);
            break;
          default:
            this.router.navigate(['/landing']);
        }
      } catch (error) {
        console.error('Invalid userDetails JSON:', error);
        this.router.navigate(['/landing']);
      }
    } else {
      this.router.navigate(['/landing']);
    }
  }
}
