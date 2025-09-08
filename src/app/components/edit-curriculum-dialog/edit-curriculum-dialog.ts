import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Grade } from '../../interface';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-edit-curriculum-dialog',
  imports: [
    CommonModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    ReactiveFormsModule,
  ],
  templateUrl: './edit-curriculum-dialog.html',
  styleUrls: ['./edit-curriculum-dialog.scss'],
})
export class EditCurriculumDialogComponent {
  editForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<EditCurriculumDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Grade
  ) {
    this.editForm = this.fb.group({
      finalGrade: [data.finalGrade, [Validators.min(0)]],
    });
  }

  save() {
    if (this.editForm.valid) {
      const updatedData = { ...this.data, ...this.editForm.value };
      this.dialogRef.close(updatedData);
    }
  }

  cancel() {
    this.dialogRef.close();
  }
}
