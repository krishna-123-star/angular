import { Component, OnDestroy, signal } from '@angular/core';
import { concat, filter, from, interval, map, merge, Observable, of, Subscription, take, tap } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
 doubledValues: number[] = [];

  ngOnInit() {
const source1 = interval(1000).pipe(take(3));
const source2 = interval(500).pipe(take(6));
const merged = merge(source1, source2);
merged.subscribe(result => console.log(result));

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
