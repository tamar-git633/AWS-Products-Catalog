import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root',
})
export class StoreServie {
  private apiUrl = 'https://g975d3qowc.execute-api.us-east-1.amazonaws.com/prod/products'; 

  constructor(private http: HttpClient) { }

  getProducts(categoryId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}?category_id=${categoryId}`);
  }
getProductById(categoryId: number, productId: number): Observable<any> {
  const singleProductUrl = 'https://g975d3qowc.execute-api.us-east-1.amazonaws.com/prod/getProd'; 
  return this.http.get(`${singleProductUrl}?category_id=${categoryId}&product_id=${productId}`);
}
}
