import { Component } from '@angular/core';
import { AdminService } from '../../admin-service/admin.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-view-test',
  templateUrl: './view-test.component.html',
  styleUrls: ['./view-test.component.css']
})
export class ViewTestComponent {

  question:any [] =[];
  testId : any;
  constructor(private adminService:AdminService,private activatedRoute:ActivatedRoute){}

  ngOnInit(){
    this.activatedRoute.paramMap.subscribe(params =>{
        this.testId = +params.get('id');

        this.adminService.getTestQuestions(this.testId).subscribe(res=>{
          this.question = res.questions; //questions backend name
          
          console.log(this.question);
        }) 
    })


  }
}
