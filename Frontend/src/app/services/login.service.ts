import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  public token: string | null = null;
  public email: string | null = null;

  getToken(): string | null {
    return this.token;
  }

  get isLoggedIn() {
    return this.token != null;
  }

}
