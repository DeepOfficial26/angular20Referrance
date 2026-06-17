import { faker } from '@faker-js/faker';
import { writeFileSync, mkdirSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dirname, '..', 'mock-api');
mkdirSync(outDir, { recursive: true });

faker.seed(42);

const roles = [
  { id: '1', name: 'Admin', permissions: ['*'] },
  { id: '2', name: 'HR', permissions: ['employees:read', 'employees:write', 'departments:read', 'reports:read'] },
  { id: '3', name: 'Manager', permissions: ['employees:read', 'projects:read', 'projects:write', 'tasks:write'] },
  { id: '4', name: 'Employee', permissions: ['employees:read:self', 'tasks:read', 'attendance:write:self'] },
];

const permissions = [
  { id: '1', key: 'employees:read', description: 'View employees' },
  { id: '2', key: 'employees:write', description: 'Manage employees' },
  { id: '3', key: 'departments:read', description: 'View departments' },
  { id: '4', key: 'projects:read', description: 'View projects' },
  { id: '5', key: 'projects:write', description: 'Manage projects' },
  { id: '6', key: 'tasks:read', description: 'View tasks' },
  { id: '7', key: 'tasks:write', description: 'Manage tasks' },
  { id: '8', key: 'reports:read', description: 'View reports' },
  { id: '9', key: 'attendance:write:self', description: 'Mark own attendance' },
  { id: '10', key: 'employees:read:self', description: 'View own profile' },
];

const departments = Array.from({ length: 20 }, (_, i) => ({
  id: String(i + 1),
  name: faker.commerce.department(),
  code: `DEPT-${String(i + 1).padStart(3, '0')}`,
  headEmployeeId: String(faker.number.int({ min: 1, max: 200 })),
  budget: faker.number.int({ min: 100000, max: 5000000 }),
  location: faker.location.city(),
  createdAt: faker.date.past({ years: 3 }).toISOString(),
}));

const users = Array.from({ length: 50 }, (_, i) => {
  const role = roles[i === 0 ? 0 : faker.number.int({ min: 1, max: 3 })];
  return {
    id: String(i + 1),
    username: i === 0 ? 'admin' : faker.internet.username().toLowerCase(),
    email: i === 0 ? 'admin@ewmp.com' : faker.internet.email(),
    password: 'password123',
    roleId: role.id,
    role: role.name,
    permissions: role.permissions,
    departmentId: String(faker.number.int({ min: 1, max: 20 })),
    isActive: true,
    lastLogin: faker.date.recent({ days: 30 }).toISOString(),
  };
});

const employees = Array.from({ length: 500 }, (_, i) => ({
  id: String(i + 1),
  employeeCode: `EMP-${String(i + 1).padStart(5, '0')}`,
  firstName: faker.person.firstName(),
  lastName: faker.person.lastName(),
  email: faker.internet.email(),
  phone: faker.phone.number(),
  departmentId: String(faker.number.int({ min: 1, max: 20 })),
  designation: faker.person.jobTitle(),
  salary: faker.number.int({ min: 30000, max: 200000 }),
  joinDate: faker.date.past({ years: 5 }).toISOString().split('T')[0],
  status: faker.helpers.arrayElement(['active', 'inactive', 'on-leave']),
  managerId: i > 0 ? String(faker.number.int({ min: 1, max: Math.min(i, 50) })) : null,
  avatar: faker.image.avatar(),
  address: faker.location.streetAddress(),
  city: faker.location.city(),
  country: 'India',
}));

const projects = Array.from({ length: 100 }, (_, i) => ({
  id: String(i + 1),
  name: faker.company.catchPhrase(),
  code: `PRJ-${String(i + 1).padStart(4, '0')}`,
  description: faker.lorem.paragraph(),
  status: faker.helpers.arrayElement(['planning', 'active', 'on-hold', 'completed']),
  priority: faker.helpers.arrayElement(['low', 'medium', 'high', 'critical']),
  startDate: faker.date.past({ years: 1 }).toISOString().split('T')[0],
  endDate: faker.date.future({ years: 1 }).toISOString().split('T')[0],
  budget: faker.number.int({ min: 50000, max: 2000000 }),
  managerId: String(faker.number.int({ min: 1, max: 50 })),
  departmentId: String(faker.number.int({ min: 1, max: 20 })),
  progress: faker.number.int({ min: 0, max: 100 }),
}));

const tasks = Array.from({ length: 500 }, (_, i) => ({
  id: String(i + 1),
  title: faker.lorem.sentence({ min: 3, max: 8 }),
  description: faker.lorem.paragraph(),
  projectId: String(faker.number.int({ min: 1, max: 100 })),
  assigneeId: String(faker.number.int({ min: 1, max: 500 })),
  status: faker.helpers.arrayElement(['todo', 'in-progress', 'review', 'done']),
  priority: faker.helpers.arrayElement(['low', 'medium', 'high']),
  dueDate: faker.date.soon({ days: 30 }).toISOString().split('T')[0],
  estimatedHours: faker.number.int({ min: 1, max: 40 }),
  actualHours: faker.number.int({ min: 0, max: 40 }),
  tags: faker.helpers.arrayElements(['frontend', 'backend', 'design', 'testing', 'devops'], { min: 1, max: 3 }),
}));

const attendance = Array.from({ length: 1000 }, (_, i) => ({
  id: String(i + 1),
  employeeId: String(faker.number.int({ min: 1, max: 500 })),
  date: faker.date.recent({ days: 90 }).toISOString().split('T')[0],
  checkIn: '09:00',
  checkOut: '18:00',
  status: faker.helpers.arrayElement(['present', 'absent', 'half-day', 'remote', 'leave']),
  location: faker.helpers.arrayElement(['office', 'remote', 'client-site']),
  notes: faker.lorem.sentence(),
}));

const leaves = Array.from({ length: 200 }, (_, i) => ({
  id: String(i + 1),
  employeeId: String(faker.number.int({ min: 1, max: 500 })),
  type: faker.helpers.arrayElement(['sick', 'casual', 'earned', 'maternity', 'paternity']),
  startDate: faker.date.soon({ days: 60 }).toISOString().split('T')[0],
  endDate: faker.date.soon({ days: 65 }).toISOString().split('T')[0],
  status: faker.helpers.arrayElement(['pending', 'approved', 'rejected']),
  reason: faker.lorem.sentence(),
  approvedBy: String(faker.number.int({ min: 1, max: 50 })),
}));

const notifications = Array.from({ length: 300 }, (_, i) => ({
  id: String(i + 1),
  userId: String(faker.number.int({ min: 1, max: 50 })),
  title: faker.lorem.sentence({ min: 3, max: 6 }),
  message: faker.lorem.paragraph(),
  type: faker.helpers.arrayElement(['info', 'success', 'warning', 'error']),
  read: faker.datatype.boolean(),
  createdAt: faker.date.recent({ days: 14 }).toISOString(),
  link: faker.helpers.arrayElement(['/dashboard', '/tasks', '/attendance', '/projects', null]),
}));

const auditLogs = Array.from({ length: 500 }, (_, i) => ({
  id: String(i + 1),
  userId: String(faker.number.int({ min: 1, max: 50 })),
  action: faker.helpers.arrayElement(['CREATE', 'UPDATE', 'DELETE', 'LOGIN', 'LOGOUT', 'EXPORT']),
  entity: faker.helpers.arrayElement(['Employee', 'Project', 'Task', 'Department', 'User']),
  entityId: String(faker.number.int({ min: 1, max: 500 })),
  timestamp: faker.date.recent({ days: 30 }).toISOString(),
  ipAddress: faker.internet.ip(),
  userAgent: faker.internet.userAgent(),
  details: faker.lorem.sentence(),
}));

const db = {
  roles,
  permissions,
  users,
  employees,
  departments,
  projects,
  tasks,
  attendance,
  leaves,
  notifications,
  auditLogs,
};

writeFileSync(join(outDir, 'db.json'), JSON.stringify(db, null, 2));
console.log('Generated mock-api/db.json with', Object.entries(db).map(([k, v]) => `${k}: ${v.length}`).join(', '));
