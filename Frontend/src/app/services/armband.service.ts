import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ArmbandCategoriesModel, ArmbandItemModel } from '../models/ArmbandItem.model';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ArmbandService {
  private selectedArmband: any;
  public armbands: ArmbandCategoriesModel[] = [];

  constructor(private http: HttpClient) {}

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
    return this.http.get<ArmbandItemModel[]>(`${environment.apiUrl}/category/${category}`);
  }
}
