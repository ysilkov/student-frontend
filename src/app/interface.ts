export interface AuthResponse {
  message: string;
  token: string;
}
export interface Student {
  _id?: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  address?: string;
  phone?: string;
}
export interface Subject {
  idStudent: string;
  _id: string;
  name: string;
  lecturesHours: number;
  practiceHours: number;
  labHours: number;
}
export interface Enrollment {
  _id: string;
  createdAt: string;
  updatedAt: string;
  finalGrade: number | null;
  student: Student;
  subject: Subject;
  __v: number;
}
export interface Login {
  login: string;
  password: string;
}
export interface Grade extends Subject {
  finalGrade: number | null;
  subjectName: string;
}
