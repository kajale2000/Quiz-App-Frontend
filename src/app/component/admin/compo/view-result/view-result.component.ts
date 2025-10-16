import { Component } from '@angular/core';
import { UserService } from 'src/app/component/user/user-service/user.service';
import { AdminService } from '../../admin-service/admin.service';

@Component({
  selector: 'app-view-result',
  templateUrl: './view-result.component.html',
  styleUrls: ['./view-result.component.css']
})
export class ViewResultComponent {

  resultData :any;

  constructor (private adminService : AdminService){  }

  ngOnInit(){
    this.getTestResult();
  }

  getTestResult(){
    this.adminService.getTestResult().subscribe(res=>{
      this.resultData = res;
      console.log(this.resultData);
    })
  }

}
