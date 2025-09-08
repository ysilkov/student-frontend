// src/app/components/student-list/student-list.component.ts
import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Student } from '../../interface';
import { StudentService } from '../../services/student/student';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { Dashboard } from '../dashboard/dashboard';

@Component({
  selector: 'app-student-list',
  imports: [
    MatIconModule,
    MatTableModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    RouterModule,
    Dashboard,
  ],
  templateUrl: './student-list.html',
  styleUrls: ['./student-list.scss'],
})
export class StudentList implements OnInit {
  public students: Student[] = [];
  displayedColumns: string[] = [
    'lastName',
    'firstName',
    'middleName',
    'address',
    'phone',
    'actions',
  ];
  dataSource = new MatTableDataSource<Student>();

  constructor(
    private studentService: StudentService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.getStudents();
  }

  getStudents(): void {
    this.studentService.getStudents().subscribe(
      (data) => {
        this.students = data;
        this.dataSource.data = this.students;
      },
      (error) => {
        console.log(error);
        this.snackBar.open('Помилка завантаження списку студентів.', 'Закрити', { duration: 3000 });
      }
    );
  }

  editStudent(id: string): void {
    this.router.navigate(['/students/edit', id]);
  }

  deleteStudent(id: string): void {
    if (confirm('Ви впевнені, що хочете видалити цього студента?')) {
      this.studentService.deleteStudent(id).subscribe(
        () => {
          this.snackBar.open('Студента успішно видалено!', 'Закрити', { duration: 3000 });
          this.getStudents();
        },
        (error) => {
          this.snackBar.open('Помилка видалення студента.', 'Закрити', { duration: 3000 });
        }
      );
    }
  }
}
