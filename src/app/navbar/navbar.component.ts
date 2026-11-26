import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  isScrolled = false;
  isShrunk = false;
  isMobileMenuOpen = false;
  lastScrollY = 0;

  constructor() {}

  @HostListener('window:scroll')
  onWindowScroll(): void {
    const currentScrollY = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    
    // Scrolled state (for background blur)
    this.isScrolled = currentScrollY > 50;
    
    // Shrink state (based on scroll direction)
    if (currentScrollY > 100) {
      if (currentScrollY > this.lastScrollY) {
        // Scrolling down - shrink navbar
        this.isShrunk = true;
      } else {
        // Scrolling up - expand navbar
        this.isShrunk = false;
      }
    } else {
      // Near top - always expanded
      this.isShrunk = false;
    }
    
    this.lastScrollY = currentScrollY;
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
    
    // Prevent body scroll when menu is open
    if (this.isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen = false;
    document.body.style.overflow = '';
  }

  @HostListener('window:resize')
  onResize(): void {
    // Close mobile menu on desktop
    if (window.innerWidth > 768 && this.isMobileMenuOpen) {
      this.closeMobileMenu();
    }
  }
}
