
import { Component } from '@angular/core';
@Component({
  selector: 'app-reports',
  template: `
  <h3>Reports</h3>
  <a class="btn btn-primary" href="https://localhost:49406/api/Reports/export/excel" target="_blank">Download Excel</a>
  <a class="btn btn-secondary ms-2" href="https://localhost:49406/api/Reports/export/pdf" target="_blank">Download PDF</a>
  `
})
export class ReportsComponent { }
