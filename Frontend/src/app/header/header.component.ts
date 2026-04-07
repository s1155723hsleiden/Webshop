import { Component } from '@angular/core';
import { LoginService } from '../services/login.service';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CartService } from '../services/cart.service';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, CommonModule, TranslateModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  isDropdownOpen = false;

  constructor(
    protected loginService: LoginService,
    protected cart: CartService,
    private translate: TranslateService,
    private router: Router
  ) {
    this.translate.setDefaultLang('nl');
  }

  switchLanguage(lang: string) {
    this.translate.use(lang);
    this.isDropdownOpen = false;
  }

  openDropdown() { this.isDropdownOpen = true; }
  closeDropdown() { this.isDropdownOpen = false; }
  logout() {
    this.loginService.logout();
    this.router.navigate(['/login']);
  }
}
