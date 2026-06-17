import { ProjectStatus, TaskStatus } from '../enums/app-status.enum';

export interface Project {
  id: string;
  name: string;
  code: string;
  description: string;
  status: ProjectStatus | string;
  priority: string;
  startDate: string;
  endDate: string;
  budget: number;
  managerId: string;
  departmentId: string;
  progress: number;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  projectId: string;
  assigneeId: string;
  status: TaskStatus | string;
  priority: string;
  dueDate: string;
  estimatedHours: number;
  actualHours: number;
  tags: string[];
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  date: string;
  checkIn: string;
  checkOut: string;
  status: string;
  location: string;
  notes?: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: string;
  link?: string | null;
}

export interface AuditLog {
  id: string;
  userId: string;
  action: string;
  entity: string;
  entityId: string;
  timestamp: string;
  ipAddress: string;
  userAgent: string;
  details: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}
