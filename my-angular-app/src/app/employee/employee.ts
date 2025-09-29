import { Component, ElementRef, QueryList, ViewChild, ViewChildren } from '@angular/core';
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

  searchText: string = '';
    @ViewChildren('empRef') empElements!: QueryList<ElementRef>;
 searchEmployees() {
    const query = this.searchText.toLowerCase();

    this.empElements.forEach((element, index) => {
      const empName = this.employees[index].name.toLowerCase();

      if (empName.includes(query) && query !== '') {
        element.nativeElement.style.backgroundColor = 'yellow'; 
      } else {
        element.nativeElement.style.backgroundColor = ''; 
      }
    });
  }

  // selectedEmployee: any = null;
  // @ViewChild('searchInput') searchInput!: ElementRef;
  // @ViewChildren('allInputs') allInputs!: QueryList<ElementRef>;

  // searchEmployee() {
  //   const value = this.searchInput.nativeElement.value.trim();
  //   this.selectedEmployee = this.employees.find(emp => emp.name.toLowerCase() === value.toLowerCase());
  // }
}
