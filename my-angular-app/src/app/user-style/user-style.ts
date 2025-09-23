import { Component } from '@angular/core';

@Component({
  selector: '[userStyle]',
  standalone: false,
  templateUrl: './user-style.html',
  styleUrl: './user-style.css'
})
export class UserStyle {
items: string[] = [
    'Krishna',
    'Prabha',
    'Siva',
    'Kumar',
    'Reddy',
  ];
}
