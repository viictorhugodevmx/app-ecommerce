import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../data/products.data';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private items = signal<Product[]>([]);

  // selectors
  items$ = computed(() => this.items());

  total$ = computed(() =>
    this.items().reduce((acc, item) => acc + item.price, 0)
  );

  // actions
  addToCart(product: Product) {
    this.items.update(items => [...items, product]);
  }

  clear() {
    this.items.set([]);
  }
}
