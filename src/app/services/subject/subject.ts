// src/app/services/subject.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Subject } from '../../interface';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SubjectService {
  private apiUrl = `${environment.apiUrl}/subjects`;
  private studentApiUrl = `${environment.apiUrl}/students`;

  constructor(private http: HttpClient) { }

  addSubject(subject: Subject): Observable<Subject> {
    return this.http.post<Subject>(this.apiUrl, subject);
  }

  getSubjectsByStudentId(studentId: string): Observable<Subject[]> {
    return this.http.get<Subject[]>(`${this.apiUrl}/${studentId}`);
  }

  updateSubject(subjectId: string, subject: Subject): Observable<Subject> {
    return this.http.put<Subject>(`${this.apiUrl}/${subjectId}`, subject);
  }

  getSubjectById(subjectId: string): Observable<Subject> {
    return this.http.get<Subject>(`${this.apiUrl}/${subjectId}`);
  }
   deleteSubjectById(subjectId: string): Observable<Subject> {
    return this.http.delete<Subject>(`${this.apiUrl}/${subjectId}`);
  }
}

