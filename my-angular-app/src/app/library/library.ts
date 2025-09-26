import { Component } from '@angular/core';

@Component({
  selector: 'app-library',
  standalone: false,
  templateUrl: './library.html',
  styleUrl: './library.css'
})
export class Library {
chosenBook: string = '';

  onBookSelected(bookName: string) {
    this.chosenBook = bookName;
  }
}
