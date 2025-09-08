import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';

import { EnrollmentService } from '../../services/enrollment/enrollment.ts';

import { Enrollment, Grade, Subject } from '../../interface';
import { Dashboard } from '../dashboard/dashboard.js';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDialog } from '@angular/material/dialog';
import { EditCurriculumDialogComponent } from '../edit-curriculum-dialog/edit-curriculum-dialog.js';

@Component({
  selector: 'app-curriculum',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    Dashboard,
  ],
  templateUrl: './curriculum.html',
  styleUrls: ['./curriculum.scss'],
})
export class Curriculum implements OnInit {
  curriculumData = new MatTableDataSource<Enrollment>();
  displayedColumns: string[] = [
    'studentName',
    'address',
    'phone',
    'subjectName',
    'lectures',
    'practices',
    'labs',
    'grade',
    'actions',
  ];
  loading = true;

  constructor(
    private enrollmentService: EnrollmentService,
    private snackBar: MatSnackBar,
    private breakpointObserver: BreakpointObserver,
    private dialog: MatDialog
  ) {}
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit(): void {
    this.loadCurriculumData();
    this.breakpointObserver.observe([Breakpoints.XSmall, Breakpoints.Small]).subscribe((result) => {
      if (result.matches) {
        this.displayedColumns = ['studentName', 'subjectName', 'actions', 'grade'];
      } else {
        this.displayedColumns = [
          'studentName',
          'address',
          'phone',
          'subjectName',
          'lectures',
          'practices',
          'labs',
          'grade',
          'actions',
        ];
      }
    });
  }

  loadCurriculumData(): void {
    this.loading = true;
    this.enrollmentService.getAllEnrollments().subscribe(
      (enrollments) => {
        this.combineData(enrollments);
      },
      (error) => {
        this.loading = false;
        this.snackBar.open('Помилка завантаження даних.', 'Закрити', { duration: 3000 });
      }
    );
  }

  combineData(enrollments: Enrollment[]): void {
    // після обробки даних
    this.curriculumData.data = enrollments.map((enrollment) => ({
      ...enrollment,
      studentName:
        `${enrollment.student.lastName} ${enrollment.student.firstName} ${enrollment.student.middleName}` ||
        'Невідомий студент',
      address: enrollment.student?.address || '',
      phone: enrollment.student?.phone || '',
      subjectName: enrollment.subject?.name || 'Невідомий предмет',
      lecturesHours: enrollment.subject?.lecturesHours || 0,
      practiceHours: enrollment.subject?.practiceHours || 0,
      labHours: enrollment.subject?.labHours || 0,
      grade: enrollment.finalGrade,
    }));
    this.loading = false;
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.curriculumData.filter = filterValue.trim().toLowerCase();
  }

  setGrade(enrollment: Grade): void {
    const dialogRef = this.dialog.open(EditCurriculumDialogComponent, {
      width: '400px',
      data: enrollment,
    });

    dialogRef.afterClosed().subscribe((updatedEnrollment) => {
      console.log(updatedEnrollment);
      if (updatedEnrollment) {
        this.enrollmentService.updateEnrollment(updatedEnrollment).subscribe({
          next: () => {
            const index = this.curriculumData.data.findIndex(
              (e) => e._id === updatedEnrollment._id
            );

            if (index !== -1) this.curriculumData.data[index] = updatedEnrollment;
            this.curriculumData._updateChangeSubscription();
            console.log(this.curriculumData);
            this.snackBar.open(
              `Виставлення оцінки, предмет: ${enrollment.subjectName}`,
              'Закрити',
              { duration: 3000 }
            );
          },
          error: () => {
            this.snackBar.open('Помилка при оновленні даних!', 'Закрити', { duration: 3000 });
          },
        });
      }
    });
  }
}
