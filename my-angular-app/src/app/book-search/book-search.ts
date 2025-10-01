import { Component, ElementRef, ViewChild } from '@angular/core';
import { Book } from '../models/book.model';

@Component({
  selector: 'app-book-search',
  standalone: false,
  templateUrl: './book-search.html',
  styleUrl: './book-search.css'
})
export class BookSearch {
  @ViewChild('searchInput') searchInput!: ElementRef;

  allBooks: Book[] = [
    { id: 1, title: 'React', author: 'John', inStock: true },
    { id: 2, title: 'TypeScript', author: 'Krishna', inStock: false },
    { id: 3, title: 'Javascript', author: 'Ram', inStock: true },
    { id: 4, title: 'Angular', author: 'Alex', inStock: false },
  ];
  // filteredBooks: Book[] = [];
  // query: string = '';
  // ngOnInit(): void {
  //   // initialize with full list (or empty if you prefer no results initially)
  //   this.filteredBooks = [...this.allBooks];
  // }

  // ngAfterViewInit(): void {
  //   this.searchInput.nativeElement.focus();
  // }

  // onSearchChange(): void {
  //   const q = this.query.trim().toLowerCase();
  //   if (!q) {
  //     this.filteredBooks = [...this.allBooks];
  //     return;
  //   }
  //   this.filteredBooks = this.allBooks.filter(b =>
  //     b.title.toLowerCase().includes(q) ||
  //     b.author.toLowerCase().includes(q)
  //   );
  // }
}
