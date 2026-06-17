export enum EntityStatus {
  Active = 'active',
  Inactive = 'inactive',
  Pending = 'pending',
  Archived = 'archived',
}

export enum TaskStatus {
  Todo = 'todo',
  InProgress = 'in-progress',
  Review = 'review',
  Done = 'done',
}

export enum ProjectStatus {
  Planning = 'planning',
  Active = 'active',
  OnHold = 'on-hold',
  Completed = 'completed',
}

export enum AttendanceStatus {
  Present = 'present',
  Absent = 'absent',
  HalfDay = 'half-day',
  Remote = 'remote',
  Leave = 'leave',
}
