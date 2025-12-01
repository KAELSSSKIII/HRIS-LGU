import { AttendanceRecord, AttendanceStatus, Employee, EmploymentStatus, LeaveRequest, LeaveStatus, PayrollRecord, Role, User } from '../types';

// Initial Seed Data
const MOCK_EMPLOYEES: Employee[] = [
  {
    id: 'EMP-001',
    firstName: 'Maria',
    lastName: 'Santos',
    email: 'maria.santos@lgu.gov.ph',
    position: 'Administrative Officer V',
    department: 'Mayor\'s Office',
    dateHired: '2018-05-15',
    status: EmploymentStatus.REGULAR,
    salary: 45000,
    contactNumber: '09171234567',
    leaveBalance: { vacation: 12, sick: 15 }
  },
  {
    id: 'EMP-002',
    firstName: 'Juan',
    lastName: 'Dela Cruz',
    email: 'juan.delacruz@lgu.gov.ph',
    position: 'Engineering Assistant',
    department: 'Engineering',
    dateHired: '2020-01-10',
    status: EmploymentStatus.CASUAL,
    salary: 22000,
    contactNumber: '09189876543',
    leaveBalance: { vacation: 5, sick: 5 }
  },
  {
    id: 'EMP-003',
    firstName: 'Elena',
    lastName: 'Reyes',
    email: 'elena.reyes@lgu.gov.ph',
    position: 'HR Officer III',
    department: 'Human Resources',
    dateHired: '2015-08-20',
    status: EmploymentStatus.REGULAR,
    salary: 38000,
    contactNumber: '09223334444',
    leaveBalance: { vacation: 15, sick: 15 }
  }
];

const MOCK_LEAVES: LeaveRequest[] = [
  {
    id: 'LR-001',
    employeeId: 'EMP-002',
    employeeName: 'Juan Dela Cruz',
    type: 'Sick',
    startDate: '2023-10-01',
    endDate: '2023-10-02',
    reason: 'Flu',
    status: LeaveStatus.APPROVED,
    appliedDate: '2023-09-30'
  },
  {
    id: 'LR-002',
    employeeId: 'EMP-001',
    employeeName: 'Maria Santos',
    type: 'Vacation',
    startDate: '2023-11-15',
    endDate: '2023-11-20',
    reason: 'Family Vacation',
    status: LeaveStatus.PENDING,
    appliedDate: '2023-10-25'
  }
];

const today = new Date().toISOString().split('T')[0];
const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

const MOCK_ATTENDANCE: AttendanceRecord[] = [
  // Yesterday's records
  { 
    id: 'ATT-001', 
    employeeId: 'EMP-001', 
    date: yesterday, 
    amTimeIn: '07:55', 
    amTimeOut: '12:05', 
    pmTimeIn: '12:55', 
    pmTimeOut: '17:05', 
    status: AttendanceStatus.PRESENT 
  },
  { 
    id: 'ATT-002', 
    employeeId: 'EMP-002', 
    date: yesterday, 
    amTimeIn: '08:15', 
    amTimeOut: '12:00', 
    pmTimeIn: '13:00', 
    pmTimeOut: '17:00', 
    status: AttendanceStatus.LATE 
  },
  { 
    id: 'ATT-003', 
    employeeId: 'EMP-003', 
    date: yesterday, 
    amTimeIn: '07:45', 
    amTimeOut: '12:10', 
    pmTimeIn: '12:50', 
    pmTimeOut: '17:10', 
    status: AttendanceStatus.PRESENT 
  },
  
  // Today's records (Partial)
  { 
    id: 'ATT-004', 
    employeeId: 'EMP-002', 
    date: today, 
    amTimeIn: '08:00', 
    amTimeOut: null, 
    pmTimeIn: null, 
    pmTimeOut: null, 
    status: AttendanceStatus.PRESENT 
  },
  { 
    id: 'ATT-005', 
    employeeId: 'EMP-003', 
    date: today, 
    amTimeIn: '07:50', 
    amTimeOut: '12:05', 
    pmTimeIn: null, 
    pmTimeOut: null, 
    status: AttendanceStatus.PRESENT 
  },
];

// Service Layer Simulation
export const EmployeeService = {
  getAll: (): Employee[] => {
    return MOCK_EMPLOYEES;
  },
  getById: (id: string): Employee | undefined => {
    return MOCK_EMPLOYEES.find(e => e.id === id);
  },
  create: (employee: Employee): void => {
    MOCK_EMPLOYEES.push(employee);
  },
  update: (id: string, data: Partial<Employee>): void => {
    const idx = MOCK_EMPLOYEES.findIndex(e => e.id === id);
    if (idx !== -1) {
      MOCK_EMPLOYEES[idx] = { ...MOCK_EMPLOYEES[idx], ...data };
    }
  }
};

export const LeaveService = {
  getAll: (): LeaveRequest[] => {
    return MOCK_LEAVES;
  },
  create: (leave: LeaveRequest): void => {
    MOCK_LEAVES.push(leave);
  },
  updateStatus: (id: string, status: LeaveStatus): void => {
    const item = MOCK_LEAVES.find(l => l.id === id);
    if (item) item.status = status;
  }
};

export const AttendanceService = {
  getByDate: (date: string): AttendanceRecord[] => {
    return MOCK_ATTENDANCE.filter(r => r.date === date);
  },
  getForEmployee: (employeeId: string, date: string): AttendanceRecord | undefined => {
    return MOCK_ATTENDANCE.find(r => r.employeeId === employeeId && r.date === date);
  },
  
  // New method to handle specific clock actions
  logAttendance: (employeeId: string, type: 'AM_IN' | 'AM_OUT' | 'PM_IN' | 'PM_OUT'): void => {
    const today = new Date().toISOString().split('T')[0];
    const now = new Date();
    const timeString = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    
    let record = MOCK_ATTENDANCE.find(r => r.employeeId === employeeId && r.date === today);

    // Create record if it doesn't exist
    if (!record) {
      record = {
        id: `ATT-${Date.now()}`,
        employeeId,
        date: today,
        amTimeIn: null,
        amTimeOut: null,
        pmTimeIn: null,
        pmTimeOut: null,
        status: AttendanceStatus.PRESENT
      };
      MOCK_ATTENDANCE.push(record);
    }

    // Logic for updating time and status
    switch (type) {
      case 'AM_IN':
        record.amTimeIn = timeString;
        // Check Late (After 8:00 AM)
        if (now.getHours() > 8 || (now.getHours() === 8 && now.getMinutes() > 0)) {
          record.status = AttendanceStatus.LATE;
        }
        break;
      case 'AM_OUT':
        record.amTimeOut = timeString;
        break;
      case 'PM_IN':
        record.pmTimeIn = timeString;
        // Check Late (After 1:00 PM / 13:00)
        if (now.getHours() > 13 || (now.getHours() === 13 && now.getMinutes() > 0)) {
          record.status = AttendanceStatus.LATE;
        }
        break;
      case 'PM_OUT':
        record.pmTimeOut = timeString;
        break;
    }
  }
};

export const AuthService = {
  login: (username: string, role: Role): User => {
    return {
      id: 'USER-' + Math.floor(Math.random() * 1000),
      username,
      name: role === Role.ADMIN ? 'System Administrator' : 'Maria Santos', // Defaulting to EMP-001 name for demo
      role,
      avatarUrl: 'https://picsum.photos/200'
    };
  }
};