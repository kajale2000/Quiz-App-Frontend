import { Component } from '@angular/core';
import { UserService } from '../../user-service/user.service';

@Component({
  selector: 'app-view-my-test-result',
  templateUrl: './view-my-test-result.component.html',
  styleUrls: ['./view-my-test-result.component.css']
})
export class ViewMyTestResultComponent {

  dataSet :any;

  constructor(private userService:UserService){}

  ngOnInit(){
    this.getTestResult();
  }


  getTestResult(){
    this.userService.getMyTestResult().subscribe(res=>{
      this.dataSet = res;
      console.log(this.dataSet);
    },error=>{
      // alert(error.error);
    })
  }
}
