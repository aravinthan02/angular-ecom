import { Component, OnInit } from '@angular/core';
import { CartService } from '../cart.service';

@Component({
  selector: 'app-confirmation',
  templateUrl: './confirmation.component.html',
  styleUrls: ['./confirmation.component.css']
})
export class ConfirmationComponent implements OnInit {
  customerName = '';
  customerEmail = '';
  customerAddress = '';
  paymentMethod = '';
  orderItems: any[] = [];
  totalPrice = 0;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    const state = history.state;
    this.customerName = state.name ?? '';
    this.customerEmail = state.email ?? '';
    this.customerAddress = state.address ?? '';
    this.paymentMethod = state.payment ?? '';

    
    this.orderItems = this.cartService.getCartItems().map(item =>({ ...item }));
    this.calculateTotal();
    this.cartService.clearCart();

  }

  calculateTotal() {
    const rawTotal = this.orderItems.reduce((sum,item)=> {
         const qty = item.quantity ?? 1;
      return sum + (item.price * qty);

    }, 0);
    this.totalPrice = Math.round((rawTotal + Number.EPSILON) * 100) / 100;

    
  }}