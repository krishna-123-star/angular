import { Component } from '@angular/core';

@Component({
  selector: 'app-welcome',
  standalone: false,
  templateUrl: './welcome.html',
  styleUrl: './welcome.css'
})
export class Welcome {
  isLoggedIn: boolean = true;
 username: string = 'Krishna';
welcomeMessage: string = 'Welcome ';
  subMessage: string = 'Let\'s get started!';

  toggleLoginStatus(): void {
    this.isLoggedIn = !this.isLoggedIn;
  }
}
