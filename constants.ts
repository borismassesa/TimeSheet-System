import { SummaryRow, TimesheetRow, WeekDate } from './types';

export const COLORS = {
  primary: '#5B2D8E', // Deep Purple
  medium: '#7B4FA2',  // Medium Purple
  accent: '#C9A0DC',  // Light Purple
  bgLight: '#F3E5F5', // Very light purple for backgrounds
  textDark: '#2D1B4E',
};

export const MOCK_WEEK_DATES: WeekDate[] = [
  { dayName: 'Mon', date: '02 Feb' },
  { dayName: 'Tue', date: '03 Feb' },
  { dayName: 'Wed', date: '04 Feb' },
  { dayName: 'Thu', date: '05 Feb' },
  { dayName: 'Fri', date: '06 Feb' },
  { dayName: 'Sat', date: '07 Feb' },
  { dayName: 'Sun', date: '08 Feb' },
];

export const MOCK_SUMMARY: SummaryRow = {
  empIdOld: '123300',
  empIdNew: '123300',
  location: 'Canada',
  project: 'REVEL - Strategy & Design Bench',
  status: 'Completed',
  taskType: 'Non Billable',
  taskCategory: 'NB-Training',
  totalEfforts: 40.00,
  dailyEfforts: [8.00, 8.00, 8.00, 8.00, 8.00, 0.00, 0.00],
};

export const INITIAL_ROWS: TimesheetRow[] = [
  {
    id: '1',
    project: 'REVEL - Strategy',
    location: 'Canada',
    hourType: 'On-site',
    taskType: 'Non Billable',
    taskCategory: 'NB-Training',
    task: 'Not Required',
    subtask: 'Not Required',
    hours: [8, 8, 8, 8, 8, 0, 0],
    description: ''
  }
];

export const DROPDOWN_OPTIONS = {
  projects: ['REVEL - Strategy', 'REVEL - Dev', 'Internal - HR', 'Sales - Pre-sales'],
  locations: ['Canada', 'USA - New York', 'USA - San Francisco', 'UK - London', 'Remote'],
  hourTypes: ['Remote', 'Hybrid', 'On-site'],
  taskTypes: ['Billable', 'Non Billable'],
  taskCategories: [
    'Select',
    'FLH-(Floating Holiday)',
    'NB-Bench',
    'NB-Filler',
    'NB-Infogain Meetings',
    'NB-Internal Other',
    'NB-Management Activities',
    'NB-Practice Development',
    'NB-Presales',
    'NB-Regular Functions',
    'NB-Training',
    'NB-Travel Time',
    'PT-AL(Annual Leave)',
    'PT-Bereavement',
    'PT-Holiday',
    'PT-PTO',
    'PT-Sick',
    'Unpaid(UT)-Bereavement',
    'Unpaid(UT)-Jury Duty',
    'Unpaid(UT)-Leave of Absence'
  ],
  tasks: ['Not Required', 'Development', 'Testing', 'Documentation'],
  subtasks: ['Not Required', 'Frontend', 'Backend', 'API Integration'],
};