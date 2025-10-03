import { Injectable } from '@angular/core';
import { Logger } from './logger';

export interface User {
  username: string;
  name: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private users: User[] = [
    { username: 'krishna', name: 'Krishna P', email: 'krishna@example.com' },
    { username: 'alex',    name: 'Alex J',     email: 'alex@example.com' },
    { username: 'ram',     name: 'Ram K',      email: 'ram@example.com' }
  ];

  constructor(private logger: Logger) {}

  getUser(username: string): User | undefined {
    const uname = (username || '').trim();
    return this.users.find(u => u.username.toLowerCase() === uname.toLowerCase());
  }
}
