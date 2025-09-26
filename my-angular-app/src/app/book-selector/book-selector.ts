import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-book-selector',
  standalone: false,
  templateUrl: './book-selector.html',
  styleUrl: './book-selector.css'
})
export class BookSelector {
books: string[] = ['Harry Potter', 'Agni Deva', 'Naga', 'Wings of Fire'];

  selectedBook: string = '';

  @Output() bookSelected = new EventEmitter<string>();

  onSelectBook() {
    if (this.selectedBook) {
      this.bookSelected.emit(this.selectedBook);
    }
  }
}
