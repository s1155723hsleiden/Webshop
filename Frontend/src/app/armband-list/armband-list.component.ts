import { Component, OnInit } from '@angular/core';
import { ArmbandService } from '../services/armband.service';
import { ArmbandItemModel } from '../models/ArmbandItem.model';
import { FormsModule } from '@angular/forms';
import { ArmbandItemComponent } from '../armband-item/armband-item.component';

@Component({
  selector: 'app-armband-list',
  templateUrl: './armband-list.component.html',
  imports: [
    ArmbandItemComponent,
    FormsModule
  ],
  styleUrls: ['./armband-list.component.scss']
})
export class ArmbandListComponent implements OnInit {
  public filteredArmbands: ArmbandItemModel[] = [];
  public selectedCategory: string = '';
  public maxPrice: number = 20;
  public searchTerm: string = '';

  constructor(protected armbandService: ArmbandService) {}

  ngOnInit(): void {
    this.armbandService.updateArmbabands();
    // Wacht even tot de data er is, dan pas de eerste filter-run
    setTimeout(() => {
      this.applyFilters();
    }, 200);
  }

  public applyFilters(): void {

    const allProducts = this.armbandService.armbands
      .filter(category =>
        this.selectedCategory === '' ||
        category.name === this.selectedCategory
      )
      .flatMap(category => category.armbands);

    this.filteredArmbands = allProducts.filter(product => {

      const matchesPrice =
        product.price <= this.maxPrice;

      const matchesSearch =
        this.searchTerm === '' ||
        product.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(this.searchTerm.toLowerCase());

      return matchesPrice && matchesSearch;
    });
  }
}
