import { Injectable } from '@angular/core';
import { Book } from '../models/book.model';

@Injectable({
  providedIn: 'root'
})
export class Books {
  private books: Book[] = [
    { id: 1, title: 'React', author: 'John', inStock: true },
    { id: 2, title: 'TypeScript', author: 'Krishna', inStock: false },
    { id: 3, title: 'Javascript', author: 'Ram', inStock: true },
    { id: 4, title: 'Angular', author: 'Alex', inStock: true }
  ];

  getBooks(): Book[] {
    return [...this.books];
  }
}
