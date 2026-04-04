import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Login } from '../../models/login';
import { Token } from '../../models/token';
import { LoginService } from '../../services/login.service';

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
    protected loginService: LoginService
  ) { }

  login() {
    // We gebruiken hier de volledige URL met /api/auth/login
    this.httpClient.post<Token>('http://localhost:8080/api/auth/login', this.loginData).subscribe({
      next: data => {
        this.loginService.setToken(data.token);
        this.loginService.setEmail(data.email);

        console.log('Ingelogd succesvol');
        this.router.navigate(['/armbanden']);
      },
      error: (err) => {
        console.error('Login fout:', err);
        alert('Foutieve email of wachtwoord');
      }
    });
  }
}
