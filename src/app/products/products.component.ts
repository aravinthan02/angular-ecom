import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { ProductService } from '../product.service';
import { Product } from '../models/product';
import { CartService } from '../cart.service';
import { MatSnackBar } from '@angular/material/snack-bar'; 

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit,OnDestroy {

  productList: Product[] = [];
private productsSub?:Subscription;
  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.productsSub =this.productService.fetchProducts().subscribe({
      next:(data) => {
        this.productList = data;
      },
      error:()=>{
        this.showSnack('failed to load products.Please try again')
      }
    });
  }
  ngOnDestroy(){
    console.log('products component destroyed and unsubscribe')
    this.productsSub?.unsubscribe()
  }

  addToCart(item: Product) {
    this.cartService.addToCart(item);
    this.showSnack(`${item.title} added to cart!`);
  }

  private showSnack(msg: string) {
    this.snackBar.open(msg, 'Close', { duration: 1500, horizontalPosition: 'right', verticalPosition: 'top' });
  }
}