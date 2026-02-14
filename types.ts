export interface TimesheetRow {
  id: string;
  project: string;
  location: string;
  hourType: string;
  taskType: string;
  taskCategory: string;
  task: string;
  subtask: string;
  hours: number[]; // Array of 7 days (Mon-Sun)
  description?: string;
}

export interface SummaryRow {
  empIdOld: string;
  empIdNew: string;
  location: string;
  project: string;
  status: 'Completed' | 'Pending' | 'Rejected' | 'Draft';
  taskType: string;
  taskCategory: string;
  totalEfforts: number;
  dailyEfforts: number[];
}

export interface WeekDate {
  dayName: string;
  date: string;
}