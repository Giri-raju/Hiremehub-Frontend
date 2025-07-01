import { Component } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-employer-header',
  templateUrl: './employer-header.component.html',
  styleUrls: ['./employer-header.component.css']
})
export class EmployerHeaderComponent {
    constructor(private authService: AuthService, private router: Router) {}
  
    logout(): void {
      this.authService.logout(); // Clear token
      this.router.navigate(['/landing']); // Redirect
    }
}
