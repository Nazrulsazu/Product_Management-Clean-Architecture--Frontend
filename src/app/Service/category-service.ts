import { Injectable,inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Category{
  id:number;
  categoryName: string;
  categoryImage: string;
}
@Injectable({
  providedIn: 'root'
})
export class CategoryService {
    private apiUrl = 'http://localhost:7160/api/Category';

    private http = inject(HttpClient);

    getCategories():Observable<Category[]>{
      return this.http.get<Category[]>(`${this.apiUrl}`);
    }
}
