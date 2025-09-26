import { Component } from '@angular/core';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart {
products = [
    { id: 1, name: 'Laptop', price: 55000 },
    { id: 2, name: 'Smartphone', price: 25000 },
    { id: 3, name: 'Headphones', price: 3000 },
    { id: 4, name: 'Keyboard', price: 1200 }
  ];

  getCategory(price: number): string {
    if (price < 5000) return 'affordable';
    if (price > 50000) return 'expensive';
    return 'medium';
  }

  getStyle(price: number) {
    if (price < 5000) {
      return { color: 'green', fontWeight: 'bold' };  
    } else if (price > 50000) {
      return { color: 'red', fontWeight: 'bold' };   
    } else {
      return { color: 'orange', fontWeight: 'bold' }; 
    }
  }
}
