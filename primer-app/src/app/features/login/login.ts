import { Component, signal } from '@angular/core';
import { ReactiveFormsModule,FormGroup,FormControl, Validators, FormBuilder, Form } from '@angular/forms';
import { AuthService } from '../../core/services/authService';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  errorMessage = signal<string>('');
  userForm!: FormGroup;

  constructor(
    private authService : AuthService,
    private router : Router,
    private fb : FormBuilder
  ){
    this.userForm = this.fb.group({
    Nombre : ['', [Validators.required, Validators.minLength(3)]],
    Password : ['', [Validators.required, Validators.minLength(3)]]
  })
  }


  userLogin(){
    if(this.userForm.invalid) return;

    const formValue = {
      UserName: this.userForm.value.Nombre!,
      Password: this.userForm.value.Password!
    };
    this.authService.LoginRequest(formValue)
    .subscribe({
      next: res => {
        this.authService.login(res.userName);
        this.router.navigate(['/expenses']);
      },
      error: err => {
        this.errorMessage.set(err.error?.message || "Error en credenciales");
      }
        
    })
  }

}
