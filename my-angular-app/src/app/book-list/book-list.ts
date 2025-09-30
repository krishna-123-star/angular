import { Component, DoCheck, Input } from '@angular/core';
import { Book } from '../models/book.model';

@Component({
  selector: 'app-book-list',
  standalone: false,
  templateUrl: './book-list.html',
  styleUrl: './book-list.css'
})
export class BookList implements DoCheck {
 @Input() filteredBooks: Book[] = [];

  message = '';

  private prevLength: number | null = null;

  ngDoCheck(): void {
    const currLength = Array.isArray(this.filteredBooks) ? this.filteredBooks.length : 0;

    if (this.prevLength === null) {
      this.message = 'New search result';
    } else if (currLength !== this.prevLength) {
      this.message = 'New search result';
    } else {
      this.message = 'Previous search result';
    }

    this.prevLength = currLength;
  }
}