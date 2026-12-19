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
    

    this.isScrolled = currentScrollY > 50;
    
  
    if (currentScrollY > 100) {
      if (currentScrollY > this.lastScrollY) {
        
        this.isShrunk = true;
      } else {
    
        this.isShrunk = false;
      }
    } else {
      
      this.isShrunk = false;
    }
    
    this.lastScrollY = currentScrollY;
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
    
  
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
