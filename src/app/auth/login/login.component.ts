import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from 'src/app/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  message: String = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.authService.login(this.loginForm.value).subscribe({
        next: (res) => {
          console.log('Login Success:', res);
          this.authService.saveToken(res.token);
          this.message = 'Login Success!';

          // Fetch user details after saving token and save details in LocalStorage
          this.authService.getUserDetails().subscribe({
            next: (user) => {
              localStorage.setItem('userDetails', JSON.stringify(user));
              // Route based on userType
              if (user.userType === 'employer') {
                this.router.navigate(['/employer-home']);
              } else if (user.userType === 'job_seeker') {
                this.router.navigate(['/jobseeker-home']);
              } else {
                console.warn('Unknown user type:', user.userType);
                this.message = 'Unsupported user role.';
              }
            },
            error: (err) => {
              console.error('Failed to fetch user details:', err);
              this.message = 'Failed to retrieve user data.';
            },
          });
        },
        error: (err) => {
          console.error('Login Failed:', err);
          this.message = 'Login Failed!';
        },
      });
    }
  }
}
