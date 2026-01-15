import { Component } from '@angular/core';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    RouterLink
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  protected readonly RouterLink = RouterLink;
  student: string = "Student";
  parent: string = "Parent";
  department: string = "Department";
}
