import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
email: string = '';
password: string = '';

onLogin(): void {
    if (this.email && this.password) {
      alert(`Login successful!`);
    } else {
      alert('Please enter both email and password!');
    }
  }
}
