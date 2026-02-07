import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../data/products.data';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private items = signal<Product[]>([]);

  // selectors
  items$ = computed(() => this.items());
  itemsCount$ = computed(() => this.items().length);

  total$ = computed(() =>
    this.items().reduce((acc, item) => acc + item.price, 0)
  );

  // actions
  addToCart(product: Product) {
    this.items.update(items => [...items, product]);
  }

  removeFromCart(id: number) {
    this.items.update(items => items.filter(item => item.id !== id));
  }

  clear() {
    this.items.set([]);
  }


}
