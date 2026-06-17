export enum UserRole {
  Admin = 'Admin',
  HR = 'HR',
  Manager = 'Manager',
  Employee = 'Employee',
}

export enum Permission {
  EmployeesRead = 'employees:read',
  EmployeesWrite = 'employees:write',
  EmployeesReadSelf = 'employees:read:self',
  DepartmentsRead = 'departments:read',
  ProjectsRead = 'projects:read',
  ProjectsWrite = 'projects:write',
  TasksRead = 'tasks:read',
  TasksWrite = 'tasks:write',
  ReportsRead = 'reports:read',
  AttendanceWriteSelf = 'attendance:write:self',
  All = '*',
}
