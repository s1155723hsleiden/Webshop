import {Component, inject, Input} from '@angular/core';
import { RouterModule } from '@angular/router';
import {CartService} from '../services/cart.service';
import { ArmbandItemModel } from '../models/ArmbandItem.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

  @Input() public ArmbandItemModel!: ArmbandItemModel;

  private cartService = inject(CartService);

  // Random populaire armband mock data
  popularProduct = {
    id: 1,
    name: 'Gouden Beach Armband',
    price: 19.99,
    image: 'armband_image2.jpg',
    description: 'Onze meest populaire armband van dit moment'
  };

  public buttonText: string = 'Kopen';

  finishArmband(): void {
    this.cartService.addToCart(this.popularProduct as any);

    this.buttonText = 'Toegevoegd';
  }

}
