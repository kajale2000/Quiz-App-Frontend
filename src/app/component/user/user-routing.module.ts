import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './compo/dashboard/dashboard.component';
import { TakeTestComponent } from './compo/take-test/take-test.component';
import { ViewMyTestResultComponent } from './compo/view-my-test-result/view-my-test-result.component';

const routes: Routes = [
  {path :'dashboard',component:DashboardComponent},
   {path :'take-test/:id',component:TakeTestComponent},
    {path :'view-test-result',component:ViewMyTestResultComponent},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UserRoutingModule { }
