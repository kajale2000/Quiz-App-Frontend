import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {

  constructor( private formBuilder:FormBuilder,private router:Router , private authService:AuthService ){   

  }

  validateForm!:FormGroup;
  
  ngOnInit() :void  { 
    this.validateForm = this.formBuilder.group({ 
      email:[null,[Validators.required,Validators.email]],
      password:[null,[Validators.required,Validators.minLength(6),Validators.pattern('^[A-Za-z\d@$!%*]{6}$')]],
      name:[null,[Validators.required]]
    })
   }

   submitForm(){ 
    this.authService.register(this.validateForm.value).subscribe(
      res=>{ 
        if (res.status === 200) {
        alert('User registered successfully!');
        this.router.navigate(['/login']);
      }
      },
      error =>{ 
         if (error.status === 406) { // matches HttpStatus.NOT_ACCEPTABLE
        alert(error.error); // will show "User already exists" from backend
      } else {
        alert('Something went wrong');
      }
        });
    }
}


