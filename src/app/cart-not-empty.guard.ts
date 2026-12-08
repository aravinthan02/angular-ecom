import { inject } from "@angular/core";
import { CanActivateFn,Router } from "@angular/router";
import { CartService } from "./cart.service";

export const cartNotEmptyGuard:CanActivateFn = () => {
    const cart = inject(CartService);
    const router = inject(Router);
    return cart.getCartItems().length > 0 || router.createUrlTree(['/products']);
}
































