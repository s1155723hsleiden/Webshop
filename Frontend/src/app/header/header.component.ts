import { Component } from '@angular/core';
import { LoginService } from '../services/login.service';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CartService } from '../services/cart.service';
import { SwitchLanguageComponent } from './switch-language/switch-language.component'; // Importeer je nieuwe component
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, CommonModule, SwitchLanguageComponent, TranslateModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  isDropdownOpen = false;
  dropdownTimeout: any;

  constructor(
    protected loginService: LoginService,
    private router: Router,
    protected cart: CartService
  ) {}

  logout() {
    this.loginService.logout();
    this.isDropdownOpen = false;
    this.router.navigate(['/login']);
  }

  openDropdown() {
    clearTimeout(this.dropdownTimeout);
    this.isDropdownOpen = true;
  }
  closeDropdown() {
    this.dropdownTimeout = setTimeout(() => {
      this.isDropdownOpen = false;
    }, 200); // 200ms delay (kun je aanpassen)
  }
}
