import { Component, OnInit } from '@angular/core';
import { Employee } from 'src/app/models/employee';
import { EmployeeserviceService } from 'src/app/services/employeeservice.service';

@Component({
  selector: 'app-employee',
  templateUrl: './employee.component.html',
  styleUrls: ['./employee.component.css']
})
export class EmployeeComponent implements OnInit {
  employees: Employee[] = [];
  form: Employee = this.emptyForm();
  editingId: number | null = null;
  showForm = false;

  constructor(private employeeService: EmployeeserviceService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.employeeService.getAll().subscribe(data => this.employees = data);
  }

  add() {
    this.reset();
    this.showForm = true;
  }

  save() {
    if (this.editingId) {
      this.employeeService.update(this.editingId, this.form).subscribe(() => {
        this.load();
        this.reset();
        this.showForm = false;
      });
    } else {
      this.employeeService.create(this.form).subscribe(() => {
        this.load();
        this.reset();
        this.showForm = false;
      });
    }
  }

  edit(emp: Employee) {
    this.form = { ...emp };
    this.editingId = emp.id!;
    this.showForm = true;
    if (this.form.dateOfBirth) this.form.dateOfBirth = this.form.dateOfBirth.substring(0, 10);
    if (this.form.dateOfJoining) this.form.dateOfJoining = this.form.dateOfJoining.substring(0, 10);
  }

  delete(emp: Employee) {
    if (confirm(`Delete employee ${emp.firstName} ${emp.lastName}?`)) {
      this.employeeService.delete(emp.id!).subscribe(() => this.load());
    }
  }

  reset() {
    this.form = this.emptyForm();
    this.editingId = null;
    this.showForm = false;
  }

  emptyForm(): Employee {
    return {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      dateOfBirth: '',
      dateOfJoining: '',
      salary: undefined,
      departmentId: undefined
    };
  }
}
