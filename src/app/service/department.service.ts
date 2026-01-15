import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Department} from '../model/department';

@Injectable({
  providedIn: 'root',
})
export class DepartmentService {
  private baseUrl = 'http://localhost:8080/departments/api';

  constructor(
    private http: HttpClient
  ) {}

  getAllDepartments(): Observable<Department[]>{
    return this.http.get<Department[]>(`${this.baseUrl}/list/departments`);
  }
}
