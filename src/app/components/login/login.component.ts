import { Component, inject, signal } from '@angular/core';
import { ILogin } from '../model/interface/login';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { UserService } from '../../services/user.service';
import { IAPIResponse } from '../model/interface/apiResponse';
import { response } from 'express';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loginObj: ILogin = { email: '', password: '' }; //Login object follows ILogin interface
  errorMessage = signal<string>(''); //state for error message
  isLoading = signal<boolean>(false); //state to manage loading
  userService = inject(UserService); //injecting user service to use its API methods
  router = inject(Router); //injecting router to navigate on successfull login
  //onSubmit function
  onSubmit(myForm: NgForm) {
    if(myForm.valid) {
      this.isLoading = signal(true); //start loading
      this.errorMessage = signal(''); //clear the error message
      //API Service Call
      this.userService.authenticateUser(this.loginObj).subscribe({ 
        next: (response) => {
          console.log("Login Successfull"); //log successful login
          localStorage.setItem('authToken',response.token); //store response token in local storage
          this.router.navigate(['/master']); //navigate to master on successful login
        },
        error: (error) => {
          console.log("Login failed"); //log the issue
          this.errorMessage.set(error?.message || 'Invalid credentials'); //set the errorMessage
          this.isLoading.set(false); //stop loading after getting an error
        }
       })
    }
  }
}
