import React from 'react';

export enum Role {
  ADMIN = 'ADMIN',
  HR = 'HR',
  DEPT_HEAD = 'DEPT_HEAD',
  EMPLOYEE = 'EMPLOYEE'
}

export enum LeaveStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED'
}

export enum EmploymentStatus {
  REGULAR = 'REGULAR',
  CASUAL = 'CASUAL',
  JOB_ORDER = 'JOB_ORDER', // Common in LGUs
  CONTRACT_OF_SERVICE = 'CONTRACT_OF_SERVICE'
}

export enum AttendanceStatus {
  PRESENT = 'PRESENT',
  LATE = 'LATE',
  ABSENT = 'ABSENT',
  ON_LEAVE = 'ON_LEAVE'
}

export interface User {
  id: string;
  username: string;
  name: string;
  role: Role;
  avatarUrl?: string;
  departmentId?: string;
}

export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  position: string;
  department: string;
  dateHired: string;
  status: EmploymentStatus;
  salary: number;
  contactNumber: string;
  leaveBalance: {
    vacation: number;
    sick: number;
  };
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string; // Denormalized for display
  type: 'Vacation' | 'Sick' | 'Emergency' | 'Maternity/Paternity';
  startDate: string;
  endDate: string;
  reason: string;
  status: LeaveStatus;
  appliedDate: string;
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  date: string; // YYYY-MM-DD
  amTimeIn: string | null; // HH:mm
  amTimeOut: string | null; // HH:mm
  pmTimeIn: string | null; // HH:mm
  pmTimeOut: string | null; // HH:mm
  status: AttendanceStatus;
}

export interface Department {
  id: string;
  name: string;
  headId: string;
}

export interface PayrollRecord {
  id: string;
  employeeId: string;
  periodStart: string;
  periodEnd: string;
  basicPay: number;
  deductions: number; // GSIS, PhilHealth, etc.
  netPay: number;
  status: 'DRAFT' | 'POSTED' | 'PAID';
}

export interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
  allowedRoles: Role[];
}