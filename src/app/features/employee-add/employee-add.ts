import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { GROUPS, STATUSES } from '../../core/data/master.data';
import { EmployeeService } from '../../core/services/employee.service';
import { NotifierService } from '../../core/services/notifier.service';

@Component({
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatDatepickerModule,
    MatIconModule,
  ],
  selector: 'app-employee-add',
  styleUrl: './employee-add.scss',
  templateUrl: './employee-add.html',
})
export class EmployeeAdd implements OnInit {
  private employeeService = inject(EmployeeService);
  private notifierService = inject(NotifierService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private fb = inject(FormBuilder);

  today = new Date();
  statuses = STATUSES;

  // ada isinya jika halaman dibuka dari tombol Edit
  editUsername = this.route.snapshot.paramMap.get('username');
  isEdit = !!this.editUsername;

  groupKeyword = signal('');
  filteredGroups = computed(() => {
    const keyword = this.groupKeyword().trim().toLowerCase();
    return GROUPS.filter((g) => g.toLowerCase().includes(keyword));
  });

  form = this.fb.nonNullable.group({
    username: ['', Validators.required],
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    birthDate: new FormControl<Date | null>(null, Validators.required),
    basicSalary: new FormControl<number | null>(null, [
      Validators.required,
      Validators.pattern(/^\d+(\.\d{1,2})?$/),
    ]),
    status: ['', Validators.required],
    group: ['', Validators.required],
    description: ['', Validators.required],
  });

  formStatus = toSignal(this.form.statusChanges, { initialValue: this.form.status });

  get f() {
    return this.form.controls;
  }

  ngOnInit(): void {
    if (!this.isEdit) {
      return;
    }

    const employee = this.employeeService.findEmployeeByUsername(this.editUsername!);
    if (!employee) {
      this.router.navigate(['/employees']);
      return;
    }

    this.form.patchValue(employee);
    this.f.username.disable();
  }

  resetGroupSearch() {
    this.groupKeyword.set('');
  }

  saveEmployee() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    const employee = {
      ...value,
      birthDate: value.birthDate as Date,
      basicSalary: Number(value.basicSalary),
    };

    if (this.isEdit) {
      this.employeeService.updateEmployee(employee);
      this.notifierService.showNotification(`Data ${employee.username} berhasil diubah`, 'edit');
    } else {
      const saved = this.employeeService.addEmployee(employee);
      if (!saved) {
        this.f.username.setErrors({ taken: true });
        return;
      }
      this.notifierService.showNotification('Employee added successfully', 'success');
    }

    this.router.navigate(['/employees']);
  }
}