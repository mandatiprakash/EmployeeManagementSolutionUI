export interface Attendance {
  id?: number;
  employeeId: number;
  date: string; // ISO date string
  present: boolean;
}