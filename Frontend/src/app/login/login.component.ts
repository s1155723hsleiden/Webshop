import { Component } from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {Login, Register} from '../models/login';
import {FormsModule} from '@angular/forms';
import {HttpClient} from '@angular/common/http';
import {Token} from '../models/token';
import {LoginService} from '../services/login.service'; // Importeer het login-model

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  imports: [
    FormsModule,
    RouterLink
  ],
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  loginData: Login = {
    email: '',
    password: ''
  };

  registerData: Register = {
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    zipCode:'',
    address: '',
    city: '',
    country: '',
  };

  protected modeIsLogin: boolean = true;

  constructor(private router: Router, private httpClient: HttpClient, protected loginService: LoginService) { }

  logout(){
    this.loginService.email = null;
    this.loginService.token = null;
  }

  login() {
    this.httpClient.post<Token>('http://localhost:8080/api/auth/login', this.loginData).subscribe({
      next: data => {
        this.loginService.email = data.email;
        this.loginService.token = data.token;
        console.log('Logged in');
      },
      error: () => {
        alert('Error email or password');
      }
    });
  }

  register() {
    this.httpClient.post<Token>('http://localhost:8080/api/auth/register', this.registerData).subscribe({
      next: data => {
        this.loginService.email = data.email;
        this.loginService.token = data.token;
        console.log('Registered');
      },
      error: () => {
        alert('Error email or password');
      }
    });
  }
}
