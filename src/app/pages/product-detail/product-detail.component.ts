import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PRODUCTS } from '../../data/products.data';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.scss'
})
export class ProductDetailComponent {
  private route = inject(ActivatedRoute);
  private cart = inject(CartService);

  product = PRODUCTS.find(
    p => p.id === Number(this.route.snapshot.paramMap.get('id'))
  );

  addToCart() {
    if (this.product) {
      this.cart.addToCart(this.product);
    }
  }
}
