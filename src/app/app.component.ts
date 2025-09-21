import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  // username = '';
  // password = '';
  // error = '';
  // isLoggedIn = false;

  // constructor(private http: HttpClient, private router: Router) {}

  // login() {
  //   console.log('Login attempt:', this.username); // debug

  //   this.http.post<any>(`${environment.apiBaseUrl}/auth/login`, {
  //     username: this.username,
  //     password: this.password
  //   }).subscribe({
  //     next: (res) => {
  //       console.log('Login response:', res); // debug
  //       if (res && res.token) {
  //         localStorage.setItem('token', res.token);
  //         this.isLoggedIn = true;
  //         this.router.navigate(['/employees']);
  //       } else {
  //         this.error = 'Invalid response from server';
  //       }
  //     },
  //     error: (err) => {
  //       console.error('Login failed:', err);
  //       this.error = 'Login failed. Please try again.';
  //     }
  //   });
  // }
}
