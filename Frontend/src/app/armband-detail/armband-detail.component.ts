import {Component, inject, OnInit} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ArmbandService } from '../services/armband.service';
import { ArmbandItemModel } from '../models/ArmbandItem.model';
import {CartService} from '../services/cart.service';

@Component({
  selector: 'app-armband-detail',
  templateUrl: './armband-detail.component.html',
  styleUrls: ['./armband-detail.component.scss']
})
export class ArmbandDetailComponent implements OnInit {
  public ArmbandItemModel!: ArmbandItemModel;
  public buttonText: string = 'Kopen';
  private CartService = inject(CartService);

  constructor(
      private route: ActivatedRoute,
      private armbandService: ArmbandService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const found = this.armbandService.findArmbandById(id);

    if (found) {
      this.ArmbandItemModel = found;
    } else {
      console.warn('Armband met ID niet gevonden:', id);
    }
  }

  public finishArmband() {
    this.CartService.addToCart(this.ArmbandItemModel);
    this.buttonText = 'Toegevoegd aan winkelwagen';
  }

}
