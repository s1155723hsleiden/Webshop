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
  public armbands: ArmbandItemModel[] = []; // Alle armbanden
  public filteredArmbands: ArmbandItemModel[] = []; // Gefilterde armbanden
  public categories: string[] = ['Goud', 'Zilver', 'Kralen', 'Touw']; // Lijst van categorieën
  public selectedCategory: string = '';

  constructor(protected armbandService: ArmbandService) {}

  ngOnInit(): void {
    // Haal de armbanden op bij het opstarten
    this.armbandService.updateArmbabands(); // Zorg ervoor dat armbanden worden opgehaald
    this.armbands = this.armbandService.armbands
      .flatMap(category => category.armbands); // Combineer alle armbanden in één lijst
    this.filteredArmbands = this.armbands; // Toon eerst alle armbanden
  }

  // Methode voor het filteren van armbanden op basis van geselecteerde categorie
  onCategoryChange(): void {
    if (this.selectedCategory) {
      // Filter armbanden op de geselecteerde categorie
      this.filteredArmbands = this.armbands.filter(armband =>
        armband.category === this.selectedCategory
      );
    } else {
      // Als er geen categorie is geselecteerd, toon dan alle armbanden
      this.filteredArmbands = this.armbands;
    }
  }
}
