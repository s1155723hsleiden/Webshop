import { Component } from '@angular/core';
import { LoginService } from '../services/login.service';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import {CartService} from '../services/cart.service';


@Component({
  selector: 'app-header',
  standalone: true, // Zorg dat dit aan staat
  imports: [RouterLink, CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  isDropdownOpen = false;

  constructor(
    protected loginService: LoginService,
    private router: Router,
    protected cart: CartService){}

  logout() {
    this.loginService.logout();
    this.isDropdownOpen = false;
  }
}
