import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router'; 
import { Subscription } from 'rxjs';
import { CartService } from '../cart.service';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit,OnDestroy{

  checkoutForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    address: ['', Validators.required],
    payment: ['', Validators.required]
  });
 
  private formSub?:Subscription;
  constructor(private fb: FormBuilder, private snackBar: MatSnackBar, private router: Router,private cartService:CartService) {}

  ngOnInit(){
    const savedData = localStorage.getItem('checkoutData');
    if(savedData){
      this.checkoutForm.patchValue(JSON.parse(savedData))
    }

    this.formSub = this.checkoutForm.valueChanges.subscribe(val =>{

      localStorage.setItem('checkoutData',JSON.stringify(val));
    })
    
  }

  ngOnDestroy(){
    this.formSub?.unsubscribe();
    
  }

  onSubmit() {
    if (this.checkoutForm.invalid){
      this.checkoutForm.markAllAsTouched();
    return;}

    this.showSnack('Checkout submitted successfully!');

    localStorage.removeItem('checkoutData');

    const orderState = {
      ...this.checkoutForm.value,orderItems:this.cartService.getCartItems()
    };
    setTimeout(() => {
      this.router.navigate(['/confirmation'], { state: orderState });
    }, 1200);
  }

  private showSnack(msg: string) {
    this.snackBar.open(msg, 'Close', { duration: 1200, horizontalPosition: 'right', verticalPosition: 'top' });
  }
}