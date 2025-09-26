import { Component } from '@angular/core';
import { Employees } from '../models/employee.model';

@Component({
  selector: 'app-employee',
  standalone: false,
  templateUrl: './employee.html',
  styleUrl: './employee.css'
})
export class Employee {
employees: Employees[] = [
    { id: 1, name: 'John Doe', department: 'HR' },
    { id: 2, name: 'Jake', department: 'IT' },
    { id: 3, name: 'Sam', department: 'Finance' },
    { id: 4, name: 'Krishna', department: 'Marketing' }
  ];
}
