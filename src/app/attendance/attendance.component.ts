import { Component, OnInit } from '@angular/core';
import { AttendanceService } from '../services/attendance.service';
import { EmployeeserviceService } from '../services/employeeservice.service';
import { Employee } from '../models/employee';
import { Attendance } from '../models/attendance';

@Component({
  selector: 'app-attendance',
  templateUrl: './attendance.component.html'
})
export class AttendanceComponent implements OnInit {
  employees: Employee[] = [];
  selectedDate: string = '';
  attendances: { [employeeId: number]: Attendance } = {};
  selectedEmployee: Employee | null = null;

  constructor(
    private attendanceService: AttendanceService,
    private employeeService: EmployeeserviceService
  ) {}

  ngOnInit() {
    this.employeeService.getAll().subscribe(data => this.employees = data);
  }

  loadAttendance() {
    if (!this.selectedDate) return;
    this.attendanceService.getAll().subscribe(data => {
      this.attendances = {};
      data.filter(a => a.date === this.selectedDate).forEach(a => {
        this.attendances[a.employeeId] = a;
      });
    });
  }

  selectEmployee(emp: Employee) {
    this.selectedEmployee = emp;
  }

markAttendance(present: boolean) {
  if (!this.selectedEmployee) return;
  const empId = this.selectedEmployee.id;
  if (!empId) return;
  const attendance: Attendance = {
    id: this.attendances[empId]?.id,
    employeeId: empId,
    date: this.selectedDate,
    present
  };
  const save$ = attendance.id
    ? this.attendanceService.update(attendance.id, attendance)
    : this.attendanceService.create(attendance);
  save$.subscribe(() => {
    this.selectedEmployee = null;
    this.loadAttendance(); // <-- Refresh the attendance list!
  });
}
}