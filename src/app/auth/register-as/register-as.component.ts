import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register-selection',
  templateUrl: './register-as.component.html',
  styleUrls: ['./register-as.component.css']
})
export class RegisterAsComponent {
  constructor(private router: Router) {}

  navigateTo(path: string): void {
    this.router.navigateByUrl(`/${path}`);
  }
}
