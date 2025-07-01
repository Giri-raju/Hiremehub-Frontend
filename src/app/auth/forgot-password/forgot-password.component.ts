import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from 'src/app/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.css']
})
export class ForgotPasswordComponent {
  forgotForm: FormGroup;
  isSubmitting = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.forgotForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  sendOtp() {
    if (this.forgotForm.invalid) return;

    this.isSubmitting = true;
    const email = this.forgotForm.value.email;

    this.authService.sendOtp(email).subscribe({
      next: (res) => {
        console.log("OTP sent successfully...!")
        alert('OTP sent to your email');
        this.router.navigate(['/reset-password'], { queryParams: { email } });
      },
      error: (err) => {
        console.error(err);
        alert('Failed to send OTP');
      },
      complete: () => this.isSubmitting = false
    });
  }
}
