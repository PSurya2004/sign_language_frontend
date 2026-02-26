import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  username = '';
  password = '';
  message = '';
  isSuccess = false;

  constructor(private http: HttpClient, private router: Router) {}

  register() {

    this.http.post<any>('http://127.0.0.1:5000/register', {
      username: this.username,
      password: this.password
    }).subscribe({
      next: (res) => {
        this.isSuccess = true;
        this.message = res.message;

        setTimeout(() => {
          this.router.navigate(['/']);
        }, 1000);
      },
      error: (err) => {
        this.isSuccess = false;

        if (err.status === 400) {
          this.message = "User already exists";
        } else {
          this.message = "Registration failed";
        }
      }
    });
  }
}