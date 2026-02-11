import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {environment} from '../environments/environment';
import {HeaderComponent} from './header/header.component';
import {ArmbandDetailComponent} from './armband-detail/armband-detail.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'Webshop';
  protected apiUrl = environment.apiUrl;
}
