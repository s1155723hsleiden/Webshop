// Bestand: src/app/components/login/login.component.ts
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { LoginService } from '../../services/login.service';

export interface Login {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  zipCode: string;
  city: string;
  country: string;
}

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class LoginComponent {
  loginData: Login = {
    email: '',
    password: ''
  };

  constructor(
    private router: Router,
    private httpClient: HttpClient,
    private loginService: LoginService
  ) {}

  login() {
    // POST naar backend login endpoint
    this.httpClient.post<LoginResponse>('http://localhost:8080/api/auth/login', this.loginData)
      .subscribe({
        next: (data) => {
          // ✅ Sla token en email op
          this.loginService.setToken(data.token.trim());
          this.loginService.setEmail(data.email);

          // ✅ Sla volledige gebruiker op
          localStorage.setItem('user', JSON.stringify({
            email: data.email,
            firstName: data.firstName,
            lastName: data.lastName,
            address: data.address,
            zipCode: data.zipCode,
            city: data.city,
            country: data.country
          }));

          console.log('Ingelogd succesvol:', data);
          // Navigeer naar de webshop
          this.router.navigate(['/armbanden']);
        },
        error: (err) => {
          console.error('Login fout:', err);
          alert('Foutieve email of wachtwoord');
        }
      });
  }
}
