import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SignupComponent } from './component/auth/signup/signup.component';
import { SigninComponent } from './component/auth/signin/signin.component';

const routes: Routes = [
 
  {path :'register',component:SignupComponent},
  {path :'login',component:SigninComponent},
  {path :'user',loadChildren:()=>import('./component/user/user.module').then(m=>m.UserModule)},
  {path :'admin',loadChildren:()=>import('./component/admin/admin.module').then(m=>m.AdminModule)},

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
