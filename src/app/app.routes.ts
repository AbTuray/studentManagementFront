import { Routes } from '@angular/router';
import {Home} from './components/home/home';
import {StudentComponent} from './components/student.component/student.component';
import {ParentComponent} from './components/parent.component/parent.component';
import {DepartmentComponent} from './components/department.component/department.component';

export const routes: Routes = [
  {path: "home-page", component: Home},
  {path: "student-page", component: StudentComponent},
  {path: "parent-page", component: ParentComponent},
  {path: "department-page", component: DepartmentComponent},
  {path: "", redirectTo: "home", pathMatch: "full"},
];
