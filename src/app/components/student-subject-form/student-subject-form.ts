// src/app/components/student-subject-form/student-subject-form.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { SubjectService } from '../../services/subject/subject';
import { CommonModule } from '@angular/common';
import { Subject } from '../../interface';
import { Dashboard } from '../dashboard/dashboard';

@Component({
  selector: 'app-student-subject-form',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    ReactiveFormsModule,
    RouterModule,
    MatTableModule,
    MatIconModule,
    Dashboard,
  ],
  templateUrl: './student-subject-form.html',
  styleUrls: ['./student-subject-form.scss'],
})
export class StudentSubjectForm implements OnInit {
  subjectForm: FormGroup;
  studentId: string | null = null;
  subjectId: string | null = null;
  isEditMode = false;
  loading = false;

  subjects: Subject[] = [];
  displayedColumns: string[] = ['name', 'lectures', 'practices', 'labs', 'actions'];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar,
    private subjectService: SubjectService
  ) {
    this.subjectForm = this.fb.group({
      idStudent: [null],
      subjectId: [null],
      name: ['', Validators.required],
      lecturesVolume: ['', [Validators.required, Validators.min(0)]],
      practicesVolume: ['', [Validators.required, Validators.min(0)]],
      labsVolume: ['', [Validators.required, Validators.min(0)]],
    });
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      this.studentId = params.get('id')!;
      this.subjectForm.patchValue({ idStudent: this.studentId });
      this.loadSubjects();
    });
  }

  loadSubjects(): void {
    if (this.studentId) {
      this.subjectService.getSubjectsByStudentId(this.studentId).subscribe(
        (data) => {
          this.subjects = data;
        },
        (error) => {
          this.snackBar.open('Помилка завантаження предметів.', 'Закрити', { duration: 3000 });
        }
      );
    }
  }

  onSubmit(): void {
    if (this.subjectForm.invalid) {
      this.snackBar.open('Будь ласка, заповніть усі поля коректно.', 'Закрити', { duration: 3000 });
      return;
    }

    this.loading = true;
    const newSubject = { ...this.subjectForm.value };
    if (
      !Number.isNaN(Number(newSubject.labsVolume)) !== false &&
      !Number.isNaN(Number(newSubject.practicesVolume)) !== false &&
      !Number.isNaN(Number(newSubject.lecturesVolume)) !== false
    ) {
      this.subjectService.addSubject(newSubject).subscribe(
        () => {
          this.snackBar.open('Предмет успішно додано!', 'Закрити', { duration: 3000 });
          this.subjectForm.reset({
            idStudent: this.studentId,
            lecturesVolume: '',
            practicesVolume: '',
            labsVolume: '',
          });
          this.loading = false;
          this.loadSubjects();
        },
        (error) => {
          this.loading = false;
          this.snackBar.open(`Помилка додавання предмета. `, 'Закрити', { duration: 3000 });
        }
      );
    } else {
      this.snackBar.open(`Введені не години.`, 'Закрити', { duration: 3000 });
    }
  }

  onEdit(subject: Subject): void {
    this.isEditMode = true;
    this.subjectId = this.studentId;
    this.subjectForm.patchValue({
      name: subject.name,
      subjectId: subject._id,
      lecturesVolume: subject.lecturesHours,
      practicesVolume: subject.practiceHours,
      labsVolume: subject.labHours,
    });
  }
  exit(): void {
    this.isEditMode = false;
    this.subjectForm.reset({
      idStudent: this.studentId,
      lecturesVolume: '',
      practicesVolume: '',
      labsVolume: '',
    });
  }
  onUpdate(): void {
    if (this.subjectForm.invalid || !this.subjectId) {
      this.snackBar.open('Будь ласка, заповніть усі поля коректно.', 'Закрити', { duration: 3000 });
      return;
    }

    this.loading = true;
    const updatedSubject = { id: this.subjectId, ...this.subjectForm.value };
    this.subjectService.updateSubject(updatedSubject.subjectId, updatedSubject).subscribe(
      () => {
        this.snackBar.open('Предмет успішно оновлено!', 'Закрити', { duration: 3000 });
        this.isEditMode = false;
        this.subjectId = null;
        this.subjectForm.reset({
          idStudent: this.studentId,
          lecturesVolume: '',
          practicesVolume: '',
          labsVolume: '',
        });
        this.loading = false;
        this.loadSubjects();
      },
      (error) => {
        this.loading = false;
        this.snackBar.open('Помилка оновлення предмета.', 'Закрити', { duration: 3000 });
      }
    );
  }
  deleteStudent(id: string): void {
    if (confirm('Ви впевнені, що хочете видалити цей предмет')) {
      this.subjectService.deleteSubjectById(id).subscribe(
        () => {
          this.snackBar.open('Предмет успішно видалено!', 'Закрити', { duration: 3000 });
          this.loadSubjects();
        },
        (error) => {
          this.snackBar.open('Помилка видалення предмета.', 'Закрити', { duration: 3000 });
        }
      );
    }
  }
}
