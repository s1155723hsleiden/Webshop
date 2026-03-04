import { Component, inject, Input, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ArmbandService } from '../services/armband.service';
import { ArmbandItemModel } from '../models/ArmbandItem.model';
import { CartService } from '../services/cart.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-armband-item',
  standalone: true,
  imports: [
    RouterModule,
    FormsModule
  ],
  templateUrl: './armband-item.component.html',
  styleUrl: './armband-item.component.scss'
})
export class ArmbandItemComponent implements OnInit {

  @Input() public ArmbandItemModel!: ArmbandItemModel;

  private cartService = inject(CartService);
  private armbandService = inject(ArmbandService);
  private route = inject(ActivatedRoute);


  ngOnInit(): void {
    if (!this.ArmbandItemModel || this.ArmbandItemModel.id === 0) {

      const id = Number(this.route.snapshot.paramMap.get('id'));

      if (id) {
        const found = this.armbandService.findArmbandById(id);

        if (found) {
          this.ArmbandItemModel = found;
        }
      }
    }
  }
  public buttonText: string = 'Kopen';

  finishArmband(): void {
    this.cartService.addToCart(this.ArmbandItemModel);

    this.buttonText = 'Toegevoegd';
  }
}
