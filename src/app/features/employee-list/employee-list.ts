import { inject, AfterViewInit, Component, DestroyRef, OnInit, ViewChild } from '@angular/core';
import { RouterLink, RouterOutlet, Router} from '@angular/router';
import { MatPaginator , MatPaginatorModule, PageEvent} from '@angular/material/paginator';
import { FormControl, FormGroup, Validators ,ReactiveFormsModule} from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDialog } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule} from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatSort, MatSortModule, Sort } from '@angular/material/sort';
import { EmployeeService } from '../../core/services/employee.service';
import { Employee } from '../../core/models/employee.model';
import { NotifierService } from '../../core/services/notifier.service';
import { ListStateService } from '../../core/services/list-state.service';



@Component({
  imports: [
      ReactiveFormsModule,
      MatTableModule,
      MatPaginatorModule,
      MatSortModule, 
      MatFormFieldModule, 
      MatIconModule, 
      MatButtonModule,
      MatInputModule
    ],
  selector: 'app-employee-list',
  styleUrl: './employee-list.scss',
  templateUrl: './employee-list.html',
})
export class EmployeeList implements OnInit ,AfterViewInit{
  private employeeService = inject(EmployeeService);
  private notifierService = inject(NotifierService);
  private router = inject(Router);
  private listState = inject(ListStateService);
  private destroyRef = inject(DestroyRef);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  state = this.listState.state
  pageSizeOptions = [5, 10, 25, 50, 100];

  columns : { key: keyof Employee, label: string }[] = [
    { key: 'username', label: 'Username' },
    { key: 'firstName', label: 'First Name' },
    { key: 'lastName', label: 'Last Name' },
    { key: 'email', label: 'Email' },
    { key: 'birthDate', label: 'Birth Date' },
    { key: 'basicSalary', label: 'Basic Salary' },
    { key: 'status', label: 'Status' },
    { key: 'group', label: 'Group' },
    { key: 'description', label: 'Description' }
  ];

  displayedColumns = [...this.columns.map(col => col.key), 'actions'];

  dataSource = new MatTableDataSource<Employee>([]);
  
  filterForm = new FormGroup({
    name: new FormControl(this.state.name,{nonNullable: true}),
    email: new FormControl(this.state.email,{nonNullable: true}),
  });
  ngOnInit():void {
    this.loadEmployees();
    
  }
  
  async loadEmployees() {
    this.dataSource.data = await this.employeeService.getAllEmployees();

    this.dataSource.filterPredicate = (row ,raw) => {
      const { name, email } = JSON.parse(raw);
      const fullName = `${row.firstName} ${row.lastName}`.toLowerCase();
      const nameMatch = fullName.includes(name.toLowerCase());
      const emailMatch = row.email.toLowerCase().includes(email);
      return nameMatch && emailMatch;
    };
    this.applyFilter();

    this.filterForm.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.state.name = this.filterForm.get('name')?.value || '';
      this.state.email = this.filterForm.get('email')?.value || '';
      this.applyFilter();
      this.paginator?.firstPage();
    });
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;

    // this.sort.sortChange.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((sort: Sort) => {
    //   this.state.sortActive = sort.active;
    //   this.state.sortDirection = sort.direction as 'asc' | 'desc';
    // });

    // this.paginator.page.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((pageEvent: PageEvent) => {
    //   this.state.pageIndex = pageEvent.pageIndex;
    //   this.state.pageSize = pageEvent.pageSize;
    // });
  }

  clearFilters() {
    this.filterForm.reset({ name: '', email: '' });
  }
  onPageChange(event: PageEvent) {
    this.state.pageIndex = event.pageIndex;
    this.state.pageSize = event.pageSize;
  }
  
  onSortChange(sort: Sort) {
    this.state.sortActive = sort.active;
    this.state.sortDirection = sort.direction as 'asc' | 'desc';
  }
  onAddEmployee() {
    this.router.navigate(['/employees/add']);
  }
  onViewEmployee(username: string) {
    this.router.navigate(['/employees', username]);
  }
  onEditEmployee(username: string) {
    this.notifierService.showNotification(`Edit data ${username}`, 'edit');
    this.router.navigate(['/employees/edit', username]);
  }

  onDeleteEmployee(username: string) {
    const yakin = confirm(`Hapus data ${username}?`);
    if (!yakin) {
      return;
    }

    const deleted = this.employeeService.deleteEmployee(username);
    if (!deleted) {
      return;
    }
    this.dataSource.data = this.employeeService.getAllEmployees();
    this.notifierService.showNotification(`Data ${username} berhasil dihapus`, 'delete');
  }
  

  applyFilter() {
    this.dataSource.filter = JSON.stringify(this.filterForm.getRawValue());
  }

  

}
