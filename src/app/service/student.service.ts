import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {StudentInformation} from '../model/student-information';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  private baseUrl = 'http://localhost:8080/students/api';

  constructor(
    private http: HttpClient
  ) {}

  getStudentById(id: number): Observable<StudentInformation>{
    return this.http.get<StudentInformation>(`${this.baseUrl}/get/student/${id}`);
  }

  getAllStudent(): Observable<StudentInformation[]>{
    return this.http.get<StudentInformation[]>(`${this.baseUrl}/list/students`);
  }

  addStudent(student: StudentInformation): Observable<StudentInformation>{
    return this.http.post<StudentInformation>(`${this.baseUrl}/add/student`, student);
  }
}
