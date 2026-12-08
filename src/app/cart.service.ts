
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

  constructor() {                                        
    try {
      const saved = localStorage.getItem('cart');
      this.cartItems = saved ? JSON.parse(saved) : [];
    } catch {
      this.cartItems = [];
    }
    this.cartCount.next(this.getItemCount());
  }

  addToCart(item: Product) {
    const existing = this.cartItems.find(p => p.id === item.id);
    existing ? existing.quantity!++ : this.cartItems.push({ ...item, quantity: 1 });
    this.updateCount();                                 
  }

  removeFromCart(item: Product) {
    this.cartItems = this.cartItems.filter(p => p.id !== item.id);
    this.updateCount();                                  
  }

  updateCount() {
    this.cartCount.next(this.getItemCount());
    this.save();                                         
  }

  getCartItems() { return this.cartItems; }

  clearCart() {
    this.cartItems = [];
    this.updateCount();                                  
  }

  private save() {                                    
    localStorage.setItem('cart', JSON.stringify(this.cartItems));
  }

  private getItemCount() {
    return this.cartItems.reduce((sum, i) => sum + (i.quantity ?? 1), 0);
  }
}