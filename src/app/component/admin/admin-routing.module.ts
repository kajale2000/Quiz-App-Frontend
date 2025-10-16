import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './compo/dashboard/dashboard.component';
import { CreateTestComponent } from './compo/create-test/create-test.component';
import { AddQestionInTestComponent } from './compo/add-qestion-in-test/add-qestion-in-test.component';
import { ViewTestComponent } from './compo/view-test/view-test.component';
import { ViewResultComponent } from './compo/view-result/view-result.component';

const routes: Routes = [
  {path :'dashboard',component:DashboardComponent},
  {path :'create-test',component:CreateTestComponent},
  {path :'add-question/:id',component:AddQestionInTestComponent},
  {path :'view-test/:id',component:ViewTestComponent},
  {path :'test-result',component:ViewResultComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
