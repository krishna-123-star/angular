import { Component, OnDestroy, signal } from '@angular/core';
import { concat, debounceTime, filter, from, fromEvent, interval, map, merge, Observable, of, reduce, Subscription, take, tap } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  totalSum: number = 0;

  ngOnInit() {
    const numbers = of(1, 2, 3, 4, 5);

    numbers.pipe(
      reduce((acc, value) => acc + value, 0)   
    ).subscribe(result => this.totalSum = result);
  }
//  doubledValues: number[] = [];
// evenNumbers: number[] = [];

//   ngOnInit() {
//     const numbers = of(1, 2, 3, 4, 5);

//     numbers.pipe(
//       filter(num => num % 2 === 0)   // keep only even numbers
//     ).subscribe(result => this.evenNumbers.push(result));
//   }
  // latestValue: string = '';

  // ngAfterViewInit() {
  //   const input = document.getElementById('input') as HTMLInputElement;

  //   const keyup$ = fromEvent(input, 'keyup').pipe(
  //     map((event: any) => event.target.value),
  //     debounceTime(300) 
  //   );

  //   keyup$.subscribe(value => {
  //     console.log(value);
  //     this.latestValue = value;
  //   });
  // }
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
