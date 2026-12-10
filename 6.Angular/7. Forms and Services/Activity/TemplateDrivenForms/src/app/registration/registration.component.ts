import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.css']
})
export class RegistrationComponent {
  today: string = new Date().toISOString().split("T")[0];
  successMessage: string;

  onSubmit(regForm: NgForm) {
    if (regForm.valid) {
      console.log("Form Submitted Successfully!");
      console.log(regForm.value);

      this.successMessage = "Registration Successful!";

      regForm.reset();
    }
  }
}