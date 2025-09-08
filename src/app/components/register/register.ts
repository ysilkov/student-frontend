import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth/auth';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-register',
  imports: [MatCardModule, MatFormFieldModule, MatInputModule, ReactiveFormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrls: ['./register.scss'],
})
export class Register implements OnInit {
  registerForm: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.registerForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  ngOnInit(): void {}

  onSubmit(): void {
    if (this.registerForm.invalid) {
      this.snackBar.open('Будь ласка, заповніть усі поля.', 'Закрити', {
        duration: 3000,
      });
      return;
    }

    this.loading = true;
    this.authService.register(this.registerForm.value).subscribe(
      () => {
        this.loading = false;
        this.snackBar.open('Реєстрація успішна! Тепер ви можете увійти.', 'Закрити', {
          duration: 5000,
        });
        this.router.navigate(['/login']);
      },
      (error) => {
        this.loading = false;
        this.snackBar.open('Помилка реєстрації: ' + error.error.message, 'Закрити', {
          duration: 5000,
        });
      }
    );
  }
}
