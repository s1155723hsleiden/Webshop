import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Register } from '../../models/login';
import { Token } from '../../models/token';
import { LoginService } from '../../services/login.service';
import {environment} from '../../../environments/environment';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrls: ['./register.scss']
})
export class RegisterComponent {
  registerData: Register = {
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    zipCode: '',
    address: '',
    city: '',
    country: '',
  };

  constructor(
    private router: Router,
    private httpClient: HttpClient,
    protected loginService: LoginService
  ) { }

  register() {
    this.httpClient.post<Token>(`${environment.apiUrl}/auth/register`, this.registerData).subscribe({
      next: () => {
        console.log('Registratie succesvol');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error(err);
        alert('Er is iets misgegaan bij de registratie. Probeer het opnieuw.');
      }
    });
  }
}
