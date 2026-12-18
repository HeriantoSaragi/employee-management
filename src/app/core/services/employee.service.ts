import { Injectable } from '@angular/core';
import { buildEmployees } from '../data/employee.data';
import { Employee } from '../models/employee.model';

@Injectable({
    providedIn: 'root'
})
export class EmployeeService {
    private employees: Employee[] = buildEmployees();

    getAllEmployees(): Employee[] {
        return [...this.employees];
    }
    findEmployeeByUsername(username: string): Employee | undefined {
        return this.employees.find(emp => emp.username === username);
    }

    addEmployee(employee: Employee): boolean {
        if (this.findEmployeeByUsername(employee.username)) {
          return false; // Employee with the same username already exists
        }
        this.employees = [...this.employees, employee];
        return true;
    }

}