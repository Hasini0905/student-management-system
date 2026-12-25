import { Component, viewChild } from '@angular/core';
import { StudentList } from '../components/student-list/student-list';
import { StudentForm } from '../components/student-form/student-form';
import { Student } from '../models/student';

@Component({
  selector: 'app-dashboard',
  imports: [StudentList, StudentForm],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  studentList = viewChild.required(StudentList);
  studentForm = viewChild.required(StudentForm);

  totalStudents = 0;

  refreshStudentList(): void {
    this.studentList().loadStudents();
  }

  updateStudentCount(count: number): void {
    this.totalStudents = count;
  }

  editStudent(student: Student): void {
    this.studentForm().editStudent(student);
  }
}