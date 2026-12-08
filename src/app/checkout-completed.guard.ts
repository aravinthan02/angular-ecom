import { inject } from '@angular/core';
import { CanActivateFn,Router } from '@angular/router';

export const checkoutCompletedGuard: CanActivateFn = () => {
const router = inject(Router);
const state = router.getCurrentNavigation()?.extras.state;
return state?.['email'] || router.createUrlTree(['/products'])
};
