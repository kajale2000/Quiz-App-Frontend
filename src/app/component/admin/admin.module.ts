import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing.module';
import { DashboardComponent } from './compo/dashboard/dashboard.component';
import { CreateTestComponent } from './compo/create-test/create-test.component';
import { ReactiveFormsModule } from '@angular/forms';
import { AddQestionInTestComponent } from './compo/add-qestion-in-test/add-qestion-in-test.component';
import { ViewTestComponent } from './compo/view-test/view-test.component';
import { ViewResultComponent } from './compo/view-result/view-result.component';


@NgModule({
  declarations: [
    DashboardComponent,
    CreateTestComponent,
    AddQestionInTestComponent,
    ViewTestComponent,
    ViewResultComponent
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    ReactiveFormsModule
  ]
})
export class AdminModule { }
