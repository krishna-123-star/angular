import { Component, OnDestroy, signal } from '@angular/core';
import { filter, from, interval, map, Observable, Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
 doubledValues: number[] = [];

  ngOnInit() {
    const source = from([1, 2, 3, 4, 5]);
    source.pipe(
      filter(value => value >= 2)
    ).subscribe(result => this.doubledValues.push(result));
  }
  // ngOnDestroy() {
  //   this.stopCounter();
  // }
  // count: number = 0;
  // counterSubscription!: Subscription;

  // startCounter() {
  //   const counter$: Observable<number> = interval(1000);
    
  //   this.counterSubscription = counter$.subscribe(val => {
  //     this.count = val + 1; 
  //   });
  // }

  // stopCounter() {
  //   if (this.counterSubscription) {
  //     this.counterSubscription.unsubscribe();
  //   }
  // }
}
