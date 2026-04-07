import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ArmbandCategoriesModel, ArmbandItemModel } from '../models/ArmbandItem.model';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { LoginService } from './login.service';

@Injectable({
  providedIn: 'root'
})
export class ArmbandService {
  private selectedArmband: any;
  public armbands: ArmbandCategoriesModel[] = [];
  private loginService = inject(LoginService);

  constructor(private http: HttpClient) {}

  // Update armbanden uit de API
  updateArmbabands() {
    // Try to fetch with authentication if logged in
    const url = 'http://localhost:8080/api/category';

    this.http.get<ArmbandCategoriesModel[]>(url).subscribe({
      next: data => {
        this.armbands = data;
        console.log('Armbands loaded successfully:', data);
      },
      error: error => {
        // If 401 (unauthorized), try without auth or log the error
        if (error.status === 401) {
          console.warn('Auth required for armbands. If endpoint should be public, configure on backend.');
          console.error('Error fetching armbands (401):', error);
        } else {
          console.error('Error fetching armbands:', error);
        }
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
