import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { UserstorageService } from '../../services/userstorage.service';

@Component({
  selector: 'app-signin',
  templateUrl: './signin.component.html',
  styleUrls: ['./signin.component.css']
})
export class SigninComponent {

   constructor( private formBuilder:FormBuilder,private router:Router , private authService:AuthService ){   
  
    }  

    validateForm!:FormGroup;
      
      ngOnInit() :void  { 
        this.validateForm = this.formBuilder.group({ 
          email:[null,[Validators.required,Validators.email]],
          password:[null,[Validators.required]],
          
        })
       }

       submitForm(){ 
      this.authService.login(this.validateForm.value).subscribe(
      res=>{ 
        if (res.status === 200) {
        alert('User login successfully!');
        // this.router.navigate(['']);
      }
      const user =res.body;
      UserstorageService.saveUser(user);
      if(UserstorageService.isAdminLoggedIn()){
        this.router.navigateByUrl('/admin/dashboard');
      }else  if(UserstorageService.isUserLoggedIn()){
        this.router.navigateByUrl('/user/dashboard');
      }
      console.log(res);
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
