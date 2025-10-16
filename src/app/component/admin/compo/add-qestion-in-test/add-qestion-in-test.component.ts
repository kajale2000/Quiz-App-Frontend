import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AdminService } from '../../admin-service/admin.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-add-qestion-in-test',
  templateUrl: './add-qestion-in-test.component.html',
  styleUrls: ['./add-qestion-in-test.component.css']
})
export class AddQestionInTestComponent {

constructor(private formBuilder:FormBuilder,private adminService:AdminService,private router:Router
  ,private activatedRoute:ActivatedRoute){}

  id:number | null;
  questionForm!:FormGroup;

ngOnInit() :void{ 
    this.questionForm = this.formBuilder.group({ 
      questionText :[null,[Validators.required]],
      optionA :[null,[Validators.required]],
      optionB :[null,[Validators.required]],
      optionC :[null,[Validators.required]],
      optionD :[null,[Validators.required]],
      correctOption :[null,[Validators.required]],

    })

    this.id = this.activatedRoute.snapshot.params['id'];

  }

  submitForm(){
    const questionDTO = this.questionForm.value;
   questionDTO.id = this.id;
   
   this.adminService.addQuestionInTest(questionDTO).subscribe(res=>{
       alert("Test created");
       this.router.navigateByUrl('/admin/dashboard') ;
   },error=>{
      alert(error.error); 
   })
    
  }

}
