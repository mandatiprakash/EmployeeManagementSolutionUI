
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';

import { ReportsComponent } from './reports/reports.component';
import { AuthInterceptor } from './services/auth.interceptor';
import { DashbordComponent } from './dashbord/dashbord.component';
import { AppRoutingModule } from './app-routing.module';
import { RegisterComponent } from './register/register.component';
import { EmployeeComponent } from './Employeeslist/employee/employee.component';
import { AttendanceComponent } from './attendance/attendance.component';

@NgModule({
  declarations: [AppComponent, LoginComponent, ReportsComponent, DashbordComponent, RegisterComponent, EmployeeComponent, AttendanceComponent],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    AppRoutingModule],
  providers: [{ provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }],
  bootstrap: [AppComponent]
})
export class AppModule { }
