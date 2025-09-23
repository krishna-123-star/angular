import { Component } from '@angular/core';

@Component({
  selector: 'app-counter',
  standalone: false,
  templateUrl: './counter.html',
  styleUrl: './counter.css'
})
export class Counter {
  count: number = 0;
  increment(): void {
    this.count++;
    console.log('Count increased to:', this.count);
  }
  decrement(): void {
    this.count--;
    console.log('Count decreased to:', this.count);
  }
  isPositive(): boolean {
    return this.count > 0;
  }
  
  isNegative(): boolean {
    return this.count < 0;
  }
  
  isZero(): boolean {
    return this.count === 0;
  }
}
