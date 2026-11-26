import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router'; 

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent {

  checkoutForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    address: ['', Validators.required],
    payment: ['', Validators.required]
  });

  constructor(private fb: FormBuilder, private snackBar: MatSnackBar, private router: Router) {}

  onSubmit() {
    if (!this.checkoutForm.valid) return;
    this.showSnack('Checkout submitted successfully!');
    setTimeout(() => {
      this.router.navigate(['/confirmation'], { state: this.checkoutForm.value });
    }, 1200);
  }

  private showSnack(msg: string) {
    this.snackBar.open(msg, 'Close', { duration: 1200, horizontalPosition: 'right', verticalPosition: 'top' });
  }
}