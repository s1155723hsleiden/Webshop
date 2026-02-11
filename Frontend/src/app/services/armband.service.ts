import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ArmbandCategoriesModel, ArmbandItemModel } from '../models/ArmbandItem.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class ArmbandService {
  private selectedArmband: any;

  constructor(private http: HttpClient) {}

  public armbands: ArmbandCategoriesModel[] = [];

  // Update armbanden uit de API
  updateArmbabands() {
    this.http.get<ArmbandCategoriesModel[]>('http://localhost:8080/api/category').subscribe({
      next: data => {
        this.armbands = data;
      },
      error: error => {
        console.error('Error fetching armbands:', error);
      }
    });
  }

  // Zoek armband op basis van ID
  findArmbandById(id: number): ArmbandItemModel | undefined {
    for (const category of this.armbands) {
      const match = category.armbands.find(item => item.id === id);
      if (match) return match;
    }
    return undefined;
  }

  getArmbandsByCategory(category: string): Observable<ArmbandItemModel[]> {
    return this.http.get<ArmbandItemModel[]>(`http://localhost:8080/api/category/${category}`);
  }
}
