import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AdminService } from '../../admin-service/admin.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-test',
  templateUrl: './create-test.component.html',
  styleUrls: ['./create-test.component.css']
})
export class CreateTestComponent {

  constructor(private formBuilder:FormBuilder, private adminService :AdminService,private router:Router){ 		}

  testForm!:FormGroup;
        
        ngOnInit(){ 
          this.testForm = this.formBuilder.group({ 
            title:[null,[Validators.required]],
            description:[null,[Validators.required]],
            time:[null,[Validators.required]]
            
          })
         }
        submitForm(){ 

            if(this.testForm.valid){
              this.adminService.createTest(this.testForm.value).subscribe(res=>{
                alert("Test created");
                this.router.navigateByUrl("/admin/dashboard") ;
               },error=>{
                 alert(error.error); 
               }
            )} 
        }
}
