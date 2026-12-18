import { DatePipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { EmployeeService } from '../../core/services/employee.service';
import { RupiahPipe } from '../../shared/rupiah.pipe';

@Component({
  selector: 'app-employee-detail',
  imports: [
       DatePipe,
       RouterLink, 
       MatButtonModule, 
       RupiahPipe
  ],
  templateUrl: './employee-detail.html',
  styleUrl: './employee-detail.scss',
})
export class EmployeeDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private employeeService = inject(EmployeeService);

  employee = this.employeeService.findEmployeeByUsername(
    this.route.snapshot.paramMap.get('username') ?? ''
  );

  ngOnInit(): void {
    if (!this.employee) {
      this.router.navigate(['/employees']);
    }
  }
}