import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface User {
  email: string;
  firstName: string;
  lastName: string;
  zipCode: string;
  address: string;
  city: string;
  country: string;
}

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  private apiUrl = 'http://localhost:8080/api/users/me';

  constructor(private router: Router, private http: HttpClient) {}

  // --- TOKEN BEHEER ---
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  // DEZE FUNCTIE MOET ERIN STAAN VOOR DE LOGIN COMPONENT
  setToken(token: string): void {
    if (token) {
      localStorage.setItem('token', token.trim());
    }
  }

  // --- EMAIL BEHEER ---
  getEmail(): string | null {
    return localStorage.getItem('email');
  }

  // DEZE FUNCTIE MOET ERIN STAAN VOOR DE LOGIN COMPONENT
  setEmail(email: string): void {
    if (email) {
      localStorage.setItem('email', email);
    }
  }

  // --- STATUS BEHEER ---
  get isLoggedIn(): boolean {
    return this.getToken() !== null;
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('email');
    this.router.navigate(['/login']);
  }

  // --- API CALLS ---
  getUser(): Observable<User> {
    const token = this.getToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get<User>(this.apiUrl, { headers });
  }

  updateUser(user: User): Observable<User> {
    const token = this.getToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.put<User>(this.apiUrl, user, { headers });
  }
}
