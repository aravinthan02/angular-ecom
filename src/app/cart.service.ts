

import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from './models/product';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartItems: Product[] = [];
private cartCount = new BehaviorSubject<number>(0);
cartCount$ = this.cartCount.asObservable();

addToCart(item: Product) {
  const existing = this.cartItems.find(p => p.id === item.id);
  existing ? existing.quantity!++ : this.cartItems.push({ ...item, quantity: 1 });
  this.cartCount.next(this.getItemCount());
}

removeFromCart(item: Product) {
  this.cartItems = this.cartItems.filter(p => p.id !== item.id);
  this.cartCount.next(this.getItemCount());
}
updateCount(){
  this.cartCount.next(this.getItemCount())
}

getCartItems() { return this.cartItems; }
clearCart() { this.cartItems = []; this.cartCount.next(0); }

private getItemCount() { return this.cartItems.reduce((sum, i) => sum + (i.quantity ?? 1), 0); }
}                                                                                           