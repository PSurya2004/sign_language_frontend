import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],  
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  username = '';
  password = '';
  message = '';
  isSuccess = false;   // ✅ ADD THIS

  constructor(private http: HttpClient, private router: Router) {}

  login() {

  this.message = '';
  this.isSuccess = false;

  this.http.post<any>('http://127.0.0.1:5000/login', {
    username: this.username,
    password: this.password
  }).subscribe({
    next: (res) => {
      console.log("Login success:", res);

      this.isSuccess = true;
      this.message = res.message;

      // Navigate after short delay (better UX)
      setTimeout(() => {
        this.router.navigate(['/dashboard']);
      }, 500);
    },
    error: (err) => {
      console.log("Login error:", err);

      this.isSuccess = false;

      if (err.status === 401) {
        this.message = "Invalid username or password";
      } else {
        this.message = "Server error. Please try again.";
      }
    }
  });
}
}