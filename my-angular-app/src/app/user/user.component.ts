import { Component } from '@angular/core';
import { User, UserService } from '../services/userservice';

@Component({
  selector: 'app-user',
  templateUrl: './user.html',
  styleUrls: ['./user.css'],
  standalone: false,

})
export class UserComponent {
  username = '';
  user?: User;
  notFound = false;

  constructor(private userService: UserService) {}

  fetchUser() {
    this.notFound = false;
    this.user = this.userService.getUser(this.username);
    if (!this.user && this.username.trim()) {
      this.notFound = true;
    }
  }
}
