import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UserRoutingModule } from './user-routing.module';
import { DashboardComponent } from './compo/dashboard/dashboard.component';
import { TakeTestComponent } from './compo/take-test/take-test.component';
import { ViewMyTestResultComponent } from './compo/view-my-test-result/view-my-test-result.component';


@NgModule({
  declarations: [
    DashboardComponent,
    TakeTestComponent,
    ViewMyTestResultComponent
  ],
  imports: [
    CommonModule,
    UserRoutingModule
  ]
})
export class UserModule { }
