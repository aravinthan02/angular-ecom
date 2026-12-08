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
displayedProducts:Product[]=[];
searchTerm = '';
sortBy = '';
  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.productsSub =this.productService.fetchProducts().subscribe({
      next:(data) => {
        this.productList = data;
        this.displayedProducts =[...data];
      },
      error:()=>{
        this.showSnack('Failed to load products. Please try again')
      }
    });
  }
  ngOnDestroy(){
    this.productsSub?.unsubscribe()
  }
  updateList(){
    const query = this.searchTerm.trim().toLowerCase();
    const filtered = this.productList.filter(
      (item)=>
        item.title?.toLowerCase().includes(query) || item.category?.toLowerCase().includes(query)
    );
    this.displayedProducts = [... filtered].sort((a,b) => {
      if (this.sortBy === 'lowToHigh') return a.price - b.price;
        if(this.sortBy === 'highToLow') return b.price - a.price;
        return 0;
    
    })
  }

  addToCart(item: Product) {
    this.cartService.addToCart(item);
    this.showSnack(`${item.title} added to cart!`);
  }

  private showSnack(msg: string) {
    this.snackBar.open(msg, 'Close', { duration: 2000, horizontalPosition: 'right', verticalPosition: 'top' });
  }
}