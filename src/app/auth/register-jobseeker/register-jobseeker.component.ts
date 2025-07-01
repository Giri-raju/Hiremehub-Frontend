import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { RegistrationService } from 'src/app/services/registration.service';

@Component({
  selector: 'app-register-jobseeker',
  templateUrl: './register-jobseeker.component.html',
  styleUrls: ['./register-jobseeker.component.css']
})
export class RegisterJobseekerComponent {
  registerForm: FormGroup;
  resumeFile!: File;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private registrationService: RegistrationService
  ) {
    // Initialize the form
    this.registerForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6),Validators.maxLength(15), Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{6,}$')]],
      userName: ['', Validators.required],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      location: ['', Validators.required],
      skills: ['', Validators.required],
      experienceYears: [0, [Validators.required, Validators.min(0)]]
    });
  }

  // Capture selected file
  onFileChange(event: any) {
    if (event.target.files && event.target.files.length > 0) {
      this.resumeFile = event.target.files[0];
    }
  }

  // Submit registration form
  onSubmit(): void {
    const formData = new FormData();

    formData.append('email', this.registerForm.value.email);
    formData.append('password', this.registerForm.value.password);
    formData.append('userName', this.registerForm.value.userName);
    formData.append('phone', this.registerForm.value.phone);
    formData.append('location', this.registerForm.value.location);
    formData.append('skills', this.registerForm.value.skills);
    formData.append('experienceYears', this.registerForm.value.experienceYears);
    formData.append('resumeFile', this.resumeFile);

    this.registrationService.registerJobSeeker(formData).subscribe({
      next: (res) => {
        console.log('Registration success response:',res);
        alert('Registration successful!'); 
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error('Registration failed:', err);
        alert('Registration failed. Please try again.');
      }
    });
  }
}
