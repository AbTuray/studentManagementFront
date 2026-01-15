import {Department} from './department';
import {ParentInformation} from './parent-information';

export class StudentInformation {
   id!: number;
   firstName!: String;
   lastName!: String;
   email!: String;
   phoneNumber!: String;
   age!: number;
   address!: String;
   createdAt!: Date;
   gender!: String;
   department: Department = new Department();
   parent: ParentInformation = new ParentInformation();
}
