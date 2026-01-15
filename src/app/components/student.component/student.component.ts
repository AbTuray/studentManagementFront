import {Component, OnInit} from '@angular/core';
import {IDropdownSettings, NgMultiSelectDropDownModule} from 'ng-multiselect-dropdown';
import {CommonModule, NgFor, NgIf} from '@angular/common';
import {Department} from '../../model/department';
import {DepartmentService} from '../../service/department.service';
import {FormsModule} from '@angular/forms';
import {ParentInformation} from '../../model/parent-information';
import {StudentInformation} from '../../model/student-information';
import {StudentService} from '../../service/student.service';

@Component({
  selector: 'app-student.component',
  standalone: true,
  imports: [
    NgMultiSelectDropDownModule,
    NgIf, FormsModule, CommonModule, NgFor
  ],
  templateUrl: './student.component.html',
  styleUrl: './student.component.css',
})
export class StudentComponent implements OnInit{
  studentRegistrationFrom = 1;
  searchText = "";
  id!: number;

  departmentList: Department[] = new Array<Department>();
  selectedDepartments = new Array<Department>();

  parentList: ParentInformation[] = new Array<ParentInformation>();
  // selectedParents = new Array<ParentInformation>();

  studentList: StudentInformation[] = new Array<StudentInformation>();
  newStudent: StudentInformation = new StudentInformation();
  constructor(
    private departmentService: DepartmentService,
    private studentService: StudentService,

  ) {}

  ngOnInit() {
    this.getDepartment();
    this.getAllStudent();
  }

  prevRegistrationStep() {
    if (this.studentRegistrationFrom > 1) {
      this.studentRegistrationFrom--;
    }
  }

  nextRegistrationStep() {
    if (this.studentRegistrationFrom < 3) {
      this.studentRegistrationFrom++;
    }
  }

  deptDropDownSettings: IDropdownSettings = {
    singleSelection: true,
    idField: 'id',
    textField: 'name',
    allowSearchFilter: true,
    searchPlaceholderText: 'Search Departments',
    noDataAvailablePlaceholderText: 'No Departments Found',
    closeDropDownOnSelection: true,
  }

  deptSearchDropDownSettings: IDropdownSettings = {
    singleSelection: true,
    idField: 'id',
    textField: 'name',
    allowSearchFilter: true,
    searchPlaceholderText: 'Search Departments',
    noDataAvailablePlaceholderText: 'No Departments Found',
    closeDropDownOnSelection: true,
  }

  parentDropDownSettings: IDropdownSettings = {
    singleSelection: true,
    idField: 'id',
    textField: 'name',
    allowSearchFilter: true,
    searchPlaceholderText: 'Search Parents',
    noDataAvailablePlaceholderText: 'No Parent Found',
    closeDropDownOnSelection: true,
  }

  // Setting Date
  get todayDate(): String{
    const today = new Date();
    return today.toISOString().split('T')[0];
  }
  // Mapping Selected Department to Student
  // private mapDataToStudent(): void {
  //   if (this.selectedDepartments > 0) {
  //     this.newStudent.department = this.selectedDepartments[0];
  //   }
  //
  //   if (this.selectedParents > 0) {
  //     this.newStudent.parent = this.selectedParents[0];
  //   }
  //
  // }

  getDepartment(){
    this.departmentService.getAllDepartments().subscribe(data => {
      console.log(data);
      this.departmentList = data;
    })
  }

  getAllStudent(){
    this.studentService.getAllStudent().subscribe(data => {
      console.log(data);
      this.studentList = data;
    })
  }
  viewStudentDetails(){

  }

  editStudentDetails(id: number){
    this.studentService.getStudentById(id).subscribe(data =>{
      this.newStudent = {...data}
      this.id = id;
    })
  }

  deleteStudentDetails(){

  }

  addStudent(){
    this.studentService.addStudent(this.newStudent).subscribe(data => {
      console.log(data);
      this.getAllStudent();
      this.newStudent = new StudentInformation();
    })
  }

}
