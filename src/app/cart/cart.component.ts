
import { Component, OnInit } from '@angular/core';
import { CartService } from '../cart.service';
import { Product } from '../models/product';
import { MatSnackBar } from '@angular/material/snack-bar'; 

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {


  cartItems: Product[] = [];
totalPrice = 0;

constructor(private cartService: CartService, private snackBar: MatSnackBar) {}

ngOnInit() {
  this.cartItems = this.cartService.getCartItems();
  this.calculateTotal();
}

increaseQty(item: Product) { item.quantity!++; this.updateCart(`Quantity increased for ${item.title}`); }
decreaseQty(item: Product) { if (item.quantity! > 1) { item.quantity!--; this.updateCart(`Quantity decreased for ${item.title}`); } }
removeItem(item: Product) { this.cartService.removeFromCart(item); this.updateCart(`${item.title} removed from cart!`); }

private updateCart(msg: string) {
  this.cartItems = this.cartService.getCartItems();
  this.calculateTotal();
  this.cartService.updateCount()
  this.showSnack(msg);
}

private calculateTotal() {
  const rawTotal = this.cartItems.reduce(
    (sum, i)=>sum + i.price * (i.quantity ?? 1),0
  );
  this.totalPrice = Math.round((rawTotal + Number.EPSILON) * 100)/100;
}

private showSnack(msg: string) {
  this.snackBar.open(msg, 'Close', { duration: 1500, horizontalPosition: 'right', verticalPosition: 'top' });
}
}




 