// src/app/components/student-form/student-form.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { StudentService } from '../../services/student/student';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Dashboard } from '../dashboard/dashboard';

@Component({
  selector: 'app-student-form',
  imports: [
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    RouterModule,
    Dashboard,
  ],
  templateUrl: './student-form.html',
  styleUrls: ['./student-form.scss'],
})
export class StudentForm implements OnInit {
  studentForm: FormGroup;
  isEditMode = false;
  studentId: string | null = null;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private router: Router,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar
  ) {
    this.studentForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      middleName: ['', Validators.required],
      address: ['', [Validators.required, Validators.email]],
      phone: [null, [Validators.required, Validators.min(1)]],
    });
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      if (id) {
        this.isEditMode = true;
        this.studentId = id;
        this.getStudentById(this.studentId);
      }
    });
  }

  getStudentById(id: string): void {
    this.studentService.getStudentById(id).subscribe(
      (data) => {
        this.studentForm.patchValue(data);
      },
      (error) => {
        this.snackBar.open('Помилка завантаження даних студента.', 'Закрити', { duration: 3000 });
        this.router.navigate(['/students']);
      }
    );
  }

  onSubmit(): void {
    if (this.studentForm.invalid) {
      this.snackBar.open('Будь ласка, заповніть усі поля коректно.', 'Закрити', { duration: 3000 });
      return;
    }

    this.loading = true;
    if (this.isEditMode) {
      this.studentService.updateStudent(this.studentId!, this.studentForm.value).subscribe(
        () => this.handleSuccess('Студента успішно оновлено!'),
        (error) => this.handleError('Помилка оновлення студента.')
      );
    } else {
      this.studentService.addStudent(this.studentForm.value).subscribe(
        () => this.handleSuccess('Студента успішно додано!'),
        (error) => this.handleError('Помилка додавання студента.')
      );
    }
  }

  handleSuccess(message: string): void {
    this.loading = false;
    this.snackBar.open(message, 'Закрити', { duration: 3000 });
    this.router.navigate(['/students']);
  }

  handleError(message: string): void {
    this.loading = false;
    this.snackBar.open(message, 'Закрити', { duration: 3000 });
  }
}
