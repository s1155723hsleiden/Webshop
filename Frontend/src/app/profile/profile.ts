import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {LoginService, User} from '../services/login.service';


@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.html',
  styleUrls: ['./profile.scss']
})
export class ProfileComponent implements OnInit {
  userData: User | null = null;

  constructor(protected loginService: LoginService) { }

  ngOnInit(): void {
    this.loginService.getUser().subscribe({
      next: (data) => {
        this.userData = data;
        console.log('Profiel geladen voor:', data.email);
      },
      error: (err) => {
        console.error('Kon profiel niet laden', err);
      }
    });
  }
}
