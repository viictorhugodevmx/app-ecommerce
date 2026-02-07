import { Component, inject } from '@angular/core';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent {
  private cart = inject(CartService);

  items = this.cart.items$;
  total = this.cart.total$;

  remove(id: number) {
    this.cart.removeFromCart(id);
  }

  clearCart() {
    this.cart.clear();
  }
}
