import { Component } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-jobseeker-header',
  templateUrl: './jobseeker-header.component.html',
  styleUrls: ['./jobseeker-header.component.css']
})
export class JobseekerHeaderComponent {
    constructor(private authService: AuthService, private router: Router) {}
  
    logout(): void {
      this.authService.logout(); // Clear token and details object
      this.router.navigate(['/landing']); // Redirect
    }
} 
