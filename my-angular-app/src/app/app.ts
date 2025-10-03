import { Component, OnDestroy, signal } from '@angular/core';
import { interval, Observable, Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App implements OnDestroy {
  ngOnDestroy() {
    this.stopCounter();
  }
  count: number = 0;
  counterSubscription!: Subscription;

  startCounter() {
    const counter$: Observable<number> = interval(1000);
    
    this.counterSubscription = counter$.subscribe(val => {
      this.count = val + 1; 
    });
  }

  stopCounter() {
    if (this.counterSubscription) {
      this.counterSubscription.unsubscribe();
    }
  }
}
