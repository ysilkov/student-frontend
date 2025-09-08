import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { StudentList } from './components/student-list/student-list';
import { StudentForm } from './components/student-form/student-form';
import { StudentSubjectForm } from './components/student-subject-form/student-subject-form';
import { authResolver } from './auth-resolver';
import { Curriculum } from './components/curriculum/curriculum';

export const routes: Routes = [
  {
    path: 'login',
    component: Login,
    resolve: {
      auth: authResolver,
    },
  },
  { path: 'register', component: Register },
  { path: 'curriculums', component: Curriculum },
  {
    path: 'students',
    component: StudentList,
    resolve: {
      auth: authResolver,
    },
  },
  { path: 'students/add', component: StudentForm },
  { path: 'students/edit/:id', component: StudentForm },
  { path: 'students/:id/add-subjects', component: StudentSubjectForm },
  { path: 'students/:id/edit-subjects/:subjectId', component: StudentSubjectForm },
  { path: '', redirectTo: '/students', pathMatch: 'full' },
  { path: '**', redirectTo: '/students' },
];
