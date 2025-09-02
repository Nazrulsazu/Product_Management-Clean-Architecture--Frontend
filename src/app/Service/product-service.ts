import { Injectable,inject } from '@angular/core';
import { HttpClient} from '@angular/common/http';
import { Observable } from 'rxjs';


export interface Product{
  id: number;
  productName: string;
  price:number;
  unit:number;
  discount: number;
  description : string;
  productImage: string;
  categoryName: string;
  categoryId:number;
  expiredDateTime: string|null ;
 
}
@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = 'http://localhost:7160/api/Product';

  private http = inject(HttpClient);
//constructor (private https: HttpClient){}

  getAll():Observable<Product[]>{
    return this.http.get<Product[]>(this.apiUrl);
  }
  getProduct(id:number):Observable<Product>{
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }

  deleteProduct(id:number):Observable<{message:string}>{
  return this.http.delete<{message:string}>(`${this.apiUrl}/DeleteProduct/${id}`);
}
saveProduct(product: Product):Observable<any>{
  return this.http.post(`${this.apiUrl}/SaveProduct`,product,{responseType: "text" })
}
editProduct(id:number,product:Product): Observable<Product>{
  return this.http.put<Product>(`${this.apiUrl}/EditProduct/${id}`,product)
}
filteredProduct(categoryId?:number,dateTime?: string):Observable<Product[]>{
  let url = `${this.apiUrl}/filter`;
  const params:string[]=[];
  if(categoryId){
     params.push(`categoryId=${categoryId}`);
  }
  if(dateTime){
  params.push(`dateTime=${dateTime}`);
  }
  if(params.length>0){
    url +=`?${params.join('&')}`;
  } 
  return this.http.get<Product[]>(url);
}}

