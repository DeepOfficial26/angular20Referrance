import { EntityStatus } from '../enums/app-status.enum';

export interface Employee {
  id: string;
  employeeCode: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  departmentId: string;
  designation: string;
  salary: number;
  joinDate: string;
  status: EntityStatus | string;
  managerId: string | null;
  avatar?: string;
  address?: string;
  city?: string;
  country?: string;
}

export interface Department {
  id: string;
  name: string;
  code: string;
  headEmployeeId: string;
  budget: number;
  location: string;
  createdAt: string;
}
