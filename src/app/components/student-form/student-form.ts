
import { Component, inject, output } from '@angular/core';
import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators
} from '@angular/forms';

import { StudentService } from '../../services/student';
import { Student } from '../../models/student';

@Component({
  selector: 'app-student-form',
  imports: [ReactiveFormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentForm {

  private studentService = inject(StudentService);

  studentSaved = output<void>();

  isEditMode = false;

  studentForm = new FormGroup({
    id: new FormControl(0, Validators.required),
    fullName: new FormControl('', Validators.required),
    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),
    course: new FormControl('', Validators.required),
    age: new FormControl(0, [
      Validators.required,
      Validators.min(1)
    ])
  });

  // Load existing student details into the form
  editStudent(student: Student): void {
    this.isEditMode = true;
    this.studentForm.patchValue(student);
  }

  // Add or update student
  onSubmit(): void {

    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      return;
    }

    const student = this.studentForm.getRawValue() as Student;

    if (this.isEditMode) {
      this.studentService.updateStudent(student);
    } else {
      this.studentService.addStudent(student);
    }

    this.studentForm.reset({
      id: 0,
      fullName: '',
      email: '',
      course: '',
      age: 0
    });

    this.isEditMode = false;
    this.studentSaved.emit();
  }

  // Cancel editing
  cancelEdit(): void {
    this.studentForm.reset({
      id: 0,
      fullName: '',
      email: '',
      course: '',
      age: 0
    });

    this.isEditMode = false;
  }
}
