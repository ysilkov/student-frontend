import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth/auth';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-login',
  imports: [MatCardModule, MatFormFieldModule, MatInputModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss'],
})
export class Login implements OnInit {
  loginForm: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  ngOnInit(): void {}

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.snackBar.open('Будь ласка, заповніть усі поля.', 'Закрити', {
        duration: 3000,
      });
      return;
    }

    this.loading = true;
    this.authService.login(this.loginForm.value).subscribe(
      () => {
        this.loading = false;
        this.router.navigate(['/students']);
        this.snackBar.open('Вхід успішний!', 'Закрити', {
          duration: 3000,
        });
      },
      (error) => {
        this.loading = false;
        this.snackBar.open('Помилка входу: ' + error.error.message, 'Закрити', {
          duration: 5000,
        });
      }
    );
  }
}
