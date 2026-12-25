import { Component, OnInit, inject, output } from '@angular/core';
import { StudentService } from '../../services/student';
import { Student } from '../../models/student';

@Component({
  selector: 'app-student-list',
  imports: [],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList implements OnInit {

  private studentService = inject(StudentService);

  students: Student[] = [];
  filteredStudents: Student[] = [];
  searchText = '';

  editRequested = output<Student>();
  studentsChanged = output<number>();

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.students = this.studentService.getStudents();
    this.searchStudent();
    this.studentsChanged.emit(this.students.length);
  }

  searchStudent(): void {
    this.filteredStudents =
      this.studentService.searchStudents(this.searchText);
  }

  onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchText = input.value;
    this.searchStudent();
  }

  deleteStudent(id: number): void {
    const confirmDelete = confirm(
      'Are you sure you want to delete this student?'
    );

    if (confirmDelete) {
      this.studentService.deleteStudent(id);
      this.loadStudents();
    }
  }

  editStudent(student: Student): void {
    this.editRequested.emit(student);
  }
}