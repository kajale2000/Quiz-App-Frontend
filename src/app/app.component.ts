import { Component } from '@angular/core';
import { UserstorageService } from './component/services/userstorage.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'QuizApplication';

  isUserLoggedIn : boolean = UserstorageService.isUserLoggedIn();
  isAdminLoggedIn : boolean = UserstorageService.isAdminLoggedIn();

  constructor(private router:Router){ }

  ngOnInit()
  { this.router.events.subscribe(event =>{
    this.isUserLoggedIn= UserstorageService.isUserLoggedIn();
    this.isAdminLoggedIn= UserstorageService.isAdminLoggedIn();
  })
  }

  logOut(){ 
    UserstorageService.signOut();
    this.router.navigateByUrl('login');
  }
}
