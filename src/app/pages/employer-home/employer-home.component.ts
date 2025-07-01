import { Component } from '@angular/core';

@Component({
  selector: 'app-employer-home',
  templateUrl: './employer-home.component.html',
  styleUrls: ['./employer-home.component.css']
})
export class EmployerHomeComponent {
  userName: string = 'Guest';

  ngOnInit(): void {
    const userDetails = localStorage.getItem('userDetails');
    if (userDetails) {
      try {
        const user = JSON.parse(userDetails);
        this.userName = user?.userName || 'Guest';
      } catch (err) {
        console.error('Invalid userDetails in local storage:', err);
        this.userName = 'Guest';
      }
    }
  }
}
