import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentSubjectForm } from './student-subject-form';

describe('StudentSubjectForm', () => {
  let component: StudentSubjectForm;
  let fixture: ComponentFixture<StudentSubjectForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentSubjectForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentSubjectForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
