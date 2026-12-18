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

    updateEmployee(updated: Employee): boolean {
        const index = this.employees.findIndex((emp) => emp.username === updated.username);
        if (index === -1) {
            return false;
        }
        this.employees = this.employees.map((emp, i) => (i === index ? updated : emp));
        return true;
    }

    deleteEmployee(username: string): boolean {
        const before = this.employees.length;
        this.employees = this.employees.filter((emp) => emp.username !== username);
        return this.employees.length < before;
    }
}