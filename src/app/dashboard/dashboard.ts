import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

  output = '';

  constructor(private http: HttpClient) {}

  runScript() {
    this.http.post<any>('http://127.0.0.1:5000/run-script', {})
      .subscribe({
        next: (res) => {
          this.output = res.output;
        },
        error: (err) => {
          this.output = "Error running script";
        }
      });
  }
}