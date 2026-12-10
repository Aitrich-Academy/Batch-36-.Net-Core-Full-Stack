import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class StudentService {
  registerStudent(studentForm: any) {
    console.log("Student Registered:", studentForm);
    alert("Student Registered Successfully!");
  }
}