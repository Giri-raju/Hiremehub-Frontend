import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-jobseeker-home',
  templateUrl: './jobseeker-home.component.html',
  styleUrls: ['./jobseeker-home.component.css']
})
export class JobseekerHomeComponent implements OnInit {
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
