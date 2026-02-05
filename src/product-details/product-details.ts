import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreServie } from '../Services/store-servie';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails implements OnInit {
  product = signal<any>(null);

  constructor(private apiService: StoreServie, private router: Router, private route: ActivatedRoute) {}

ngOnInit() {
  const catId = this.route.snapshot.params['categoryId'];
  const prodId = this.route.snapshot.params['productId'];

  if (catId && prodId) {
    this.apiService.getProductById(catId, prodId).subscribe({
      next: (data: any) => this.product.set(data),
      error: (err: any) => console.error('Error fetching details:', err)
    });
  }
}

goBack() {
  const catId = this.product().category_id;
  this.router.navigate(['/products', catId]);
}
}