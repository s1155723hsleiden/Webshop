import { Component } from '@angular/core';
import { LoginService } from '../services/login.service';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common'; // Soms nodig voor bepaalde directives

@Component({
  selector: 'app-header',
  standalone: true, // Zorg dat dit aan staat
  imports: [RouterLink, CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  isDropdownOpen = false;

  constructor(protected loginService: LoginService, private router: Router) {}

  openDropdown() {
    this.isDropdownOpen = true;
  }

  closeDropdown() {
    this.isDropdownOpen = false;
  }

  logout() {
    this.loginService.logout();
    this.isDropdownOpen = false;
  }
}
