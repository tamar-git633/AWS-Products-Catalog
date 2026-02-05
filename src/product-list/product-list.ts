import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { StoreServie } from '../Services/store-servie';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList implements OnInit {
  products = signal<any[]>([]);
  currentCategory = signal<number>(1);

constructor(
  private apiService: StoreServie,
  private route: ActivatedRoute
) {}

ngOnInit() {
  this.route.params.subscribe(params => {
    const catId = +params['categoryId'] || 1;
    this.filterByCategory(catId);
  });
}
  filterByCategory(id: number) {
    this.currentCategory.set(id);
    this.apiService.getProducts(id).subscribe({
      next: (data: any) => this.products.set(data),
      error: (err: any) => console.error('Error:', err)
    });
  }
}