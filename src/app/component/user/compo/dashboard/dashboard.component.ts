import { Component } from '@angular/core';
import { UserService } from '../../user-service/user.service';


@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {

  tests = [];
  
    constructor(private userService:UserService){}

    ngOnInit(){
      this.getAllTests();
    }

    getAllTests(){
      this.userService.getTest().subscribe(res=>{

        this.tests = res;

      },error=>{
          alert("Something Went Wrong");
      })
    }

    getFormattedTime(time):string{
      const minutes = Math.floor(time/60);
      const seconds = time  % 60;

      return `${minutes} minutes ${seconds} seconds`

    }
}
