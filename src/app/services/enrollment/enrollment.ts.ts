import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Enrollment } from '../../interface';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class EnrollmentService {
  private apiUrl = `${environment.apiUrl}/academic-plans`;

  constructor(private http: HttpClient) {}

  getAllEnrollments(): Observable<Enrollment[]> {
    return this.http.get<Enrollment[]>(this.apiUrl);
  }
  updateEnrollment(enrollment: Enrollment) {
    return this.http.patch<Enrollment>(`${this.apiUrl}/${enrollment._id}`, enrollment);
  }
}
