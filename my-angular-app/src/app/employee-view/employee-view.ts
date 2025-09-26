import { Component, Input } from '@angular/core';
import { Employees } from '../models/employee.model';

@Component({
  selector: 'app-employee-view',
  standalone: false,
  templateUrl: './employee-view.html',
  styleUrl: './employee-view.css'
})
export class EmployeeView {
 @Input() employeeList: Employees[] = [];
}
