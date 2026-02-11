import {Component} from '@angular/core';
import {LoginService} from '../services/login.service';
import {RouterLink} from '@angular/router';


@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  imports: [
    RouterLink
  ],
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  constructor(protected loginService: LoginService) {
  }
}
