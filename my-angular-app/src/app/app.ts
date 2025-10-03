import { Component, OnDestroy, signal } from '@angular/core';
import { concat, filter, from, interval, map, Observable, of, Subscription, tap } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
 doubledValues: number[] = [];

  ngOnInit() {
    const source1 = of(1, 2);
const source2 = of(3, 4);
const concatenated = concat(source1, source2);
concatenated.subscribe(result => console.log(result));

    // const source = from([1, 2, 3, 4, 5]);
    // source.pipe(
    //   tap(value => console.log(`Processing: ${value}`))
    // ).subscribe();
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
