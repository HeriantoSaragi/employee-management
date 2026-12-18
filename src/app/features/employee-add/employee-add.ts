import { Component ,computed,inject,signal} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule ,Validators} from '@angular/forms';
import { Router,RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule} from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { GROUPS, STATUSES } from '../../core/data/master.data';
import { EmployeeService } from '../../core/services/employee.service';
import { NotifierService } from '../../core/services/notifier.service';




@Component({
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatDatepickerModule,
    MatIconModule,
    RouterLink
  ],
  selector: 'app-employee-add',
  styleUrl: './employee-add.scss',
  templateUrl: './employee-add.html',
})
export class EmployeeAdd {
  private employeeService = inject(EmployeeService);
  private notifierService = inject(NotifierService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  today = new Date();
  statuses = STATUSES;
  groups = GROUPS;

  groupKeyword = signal('');
  filteredGroups = computed(() => {
    const keyword = this.groupKeyword().trim().toLowerCase();
    return GROUPS.filter((g)=> g.toLowerCase().includes(keyword));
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

  resetGroupSearch() {
    this.groupKeyword.set('');
  }

  saveEmployee() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    const birthDate = value.birthDate as Date;

    const saved = this.employeeService.addEmployee({
      ...value,
      birthDate: birthDate,
      basicSalary: Number(value.basicSalary),
    });

    if (!saved) {
      this.f.username.setErrors({ taken: true });
      return;
    }

    this.notifierService.showNotification('Employee added successfully', 'success');
    this.router.navigate(['/employees']);
  }

  
}
