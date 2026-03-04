import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  public token: string | null = null;
  public email: string | null = null;

  constructor(private router: Router) {}

  getToken(): string | null {
    return this.token;
  }

  get isLoggedIn(): boolean {
    return this.token != null;
  }

  logout() {
    this.email = null;
    this.token = null;


    this.router.navigate(['/login']);
  }
}
