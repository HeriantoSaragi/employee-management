import { Component,inject,signal } from '@angular/core';
import { Router } from '@angular/router';
import {FormBuilder, FormGroup, Validators,ReactiveFormsModule} from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { NgIf } from '../../../../node_modules/@angular/common/types/_common_module-chunk';

@Component({
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  private router = inject(Router);
  private auth = inject(AuthService);
  private fb = inject(FormBuilder);

  hidePassword = signal(true);
  errorMessage = signal('');

  loginForm = this.fb.nonNullable.group({
    username : ['', Validators.required],
    password : ['', Validators.required]
  });

  submitLogin() {
    if (this.loginForm.valid) {
      const { username, password } = this.loginForm.getRawValue();

      if (this.auth.login(username, password)) {
        this.router.navigate(['/employees']);
      } else {
        this.errorMessage.set('Invalid username or password');
      }
    }
  }
}