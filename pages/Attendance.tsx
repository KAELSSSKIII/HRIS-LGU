import React, { useState, useEffect } from 'react';
import { Card, Button, Table, Badge, Input } from '../components/Shared';
import { AttendanceService, EmployeeService } from '../services/mockData';
import { AttendanceRecord, AttendanceStatus, Employee } from '../types';
import { Clock, Calendar, LogIn, LogOut, Search, Sun, Moon } from 'lucide-react';

export const Attendance: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  
  // Mock current user ID for the "My Attendance" widget
  const currentUserId = 'EMP-001'; 
  const [userTodayRecord, setUserTodayRecord] = useState<AttendanceRecord | undefined>(undefined);

  useEffect(() => {
    loadData();
  }, [selectedDate]);

  const loadData = () => {
    setEmployees(EmployeeService.getAll());
    setAttendanceRecords(AttendanceService.getByDate(selectedDate));
    
    // Check for today's record for current user
    const today = new Date().toISOString().split('T')[0];
    setUserTodayRecord(AttendanceService.getForEmployee(currentUserId, today));
  };

  const handleLog = (type: 'AM_IN' | 'AM_OUT' | 'PM_IN' | 'PM_OUT') => {
    AttendanceService.logAttendance(currentUserId, type);
    loadData();
  };

  const getStatusColor = (status: AttendanceStatus | undefined) => {
    switch (status) {
      case AttendanceStatus.PRESENT: return 'green';
      case AttendanceStatus.LATE: return 'yellow';
      case AttendanceStatus.ABSENT: return 'red';
      case AttendanceStatus.ON_LEAVE: return 'blue';
      default: return 'gray';
    }
  };

  // Merge employees with their attendance for the day
  const dailyLog = employees.map(emp => {
    const record = attendanceRecords.find(r => r.employeeId === emp.id);
    return {
      ...emp,
      attendance: record
    };
  });

  const stats = {
    present: attendanceRecords.filter(r => r.status === AttendanceStatus.PRESENT).length,
    late: attendanceRecords.filter(r => r.status === AttendanceStatus.LATE).length,
    absent: employees.length - attendanceRecords.length
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
           <h1 className="text-2xl font-bold text-slate-900">Attendance & Timekeeping</h1>
           <p className="text-slate-500">Manage daily attendance and time logs.</p>
        </div>
        <div className="flex items-center space-x-2 bg-white p-2 rounded-lg border border-slate-200 shadow-sm">
           <Calendar size={18} className="text-slate-500 ml-2" />
           <input 
             type="date" 
             className="border-none focus:ring-0 text-sm text-slate-700"
             value={selectedDate}
             onChange={(e) => setSelectedDate(e.target.value)}
           />
        </div>
      </div>

      {/* Action Area & Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Personal Clock In Widget */}
        <Card className="bg-gradient-to-br from-slate-800 to-slate-900 text-white md:col-span-1 border-none">
          <div className="flex items-center justify-between mb-6">
             <h3 className="font-semibold text-lg flex items-center">
               <Clock className="mr-2" size={20} /> My Attendance
             </h3>
             <span className="text-xs bg-slate-700 px-2 py-1 rounded text-slate-300">
               Today
             </span>
          </div>
          
          <div className="space-y-6">
            {/* Morning Session */}
            <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700">
              <div className="flex items-center text-sm font-medium text-slate-300 mb-3">
                <Sun size={14} className="mr-2 text-yellow-400" /> Morning Session (8:00 - 12:00)
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                   <label className="text-xs text-slate-500 block mb-1">Time In</label>
                   {userTodayRecord?.amTimeIn ? (
                     <div className="text-lg font-mono font-bold text-white bg-slate-800 p-2 rounded text-center border border-slate-600">
                       {userTodayRecord.amTimeIn}
                     </div>
                   ) : (
                     <button 
                       onClick={() => handleLog('AM_IN')}
                       className="w-full bg-green-600 hover:bg-green-700 text-white text-xs font-bold py-3 px-2 rounded transition-colors"
                     >
                       Clock In
                     </button>
                   )}
                </div>
                <div>
                   <label className="text-xs text-slate-500 block mb-1">Time Out</label>
                   {userTodayRecord?.amTimeOut ? (
                     <div className="text-lg font-mono font-bold text-white bg-slate-800 p-2 rounded text-center border border-slate-600">
                       {userTodayRecord.amTimeOut}
                     </div>
                   ) : (
                     <button 
                       onClick={() => handleLog('AM_OUT')}
                       disabled={!userTodayRecord?.amTimeIn}
                       className="w-full bg-red-600 hover:bg-red-700 disabled:bg-slate-700 disabled:text-slate-500 text-white text-xs font-bold py-3 px-2 rounded transition-colors"
                     >
                       Clock Out
                     </button>
                   )}
                </div>
              </div>
            </div>

            {/* Afternoon Session */}
            <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700">
              <div className="flex items-center text-sm font-medium text-slate-300 mb-3">
                <Moon size={14} className="mr-2 text-blue-400" /> Afternoon Session (1:00 - 5:00)
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                   <label className="text-xs text-slate-500 block mb-1">Time In</label>
                   {userTodayRecord?.pmTimeIn ? (
                     <div className="text-lg font-mono font-bold text-white bg-slate-800 p-2 rounded text-center border border-slate-600">
                       {userTodayRecord.pmTimeIn}
                     </div>
                   ) : (
                     <button 
                       onClick={() => handleLog('PM_IN')}
                       className="w-full bg-green-600 hover:bg-green-700 text-white text-xs font-bold py-3 px-2 rounded transition-colors"
                     >
                       Clock In
                     </button>
                   )}
                </div>
                <div>
                   <label className="text-xs text-slate-500 block mb-1">Time Out</label>
                   {userTodayRecord?.pmTimeOut ? (
                     <div className="text-lg font-mono font-bold text-white bg-slate-800 p-2 rounded text-center border border-slate-600">
                       {userTodayRecord.pmTimeOut}
                     </div>
                   ) : (
                     <button 
                       onClick={() => handleLog('PM_OUT')}
                       disabled={!userTodayRecord?.pmTimeIn}
                       className="w-full bg-red-600 hover:bg-red-700 disabled:bg-slate-700 disabled:text-slate-500 text-white text-xs font-bold py-3 px-2 rounded transition-colors"
                     >
                       Clock Out
                     </button>
                   )}
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Daily Stats */}
        <Card className="md:col-span-2">
           <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold text-slate-800">Daily Overview</h3>
              <div className="text-xs text-slate-500">Based on {employees.length} employees</div>
           </div>
           <div className="grid grid-cols-3 gap-4">
             <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 text-center">
               <div className="text-2xl font-bold text-blue-700">{stats.present}</div>
               <div className="text-xs text-blue-600 uppercase font-semibold mt-1">Present</div>
             </div>
             <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-100 text-center">
               <div className="text-2xl font-bold text-yellow-700">{stats.late}</div>
               <div className="text-xs text-yellow-600 uppercase font-semibold mt-1">Late</div>
             </div>
             <div className="bg-red-50 p-4 rounded-lg border border-red-100 text-center">
               <div className="text-2xl font-bold text-red-700">{stats.absent}</div>
               <div className="text-xs text-red-600 uppercase font-semibold mt-1">Absent</div>
             </div>
           </div>
           
           <div className="mt-6 pt-6 border-t border-slate-100">
             <div className="relative">
               <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                 <Search size={16} className="text-slate-400" />
               </div>
               <input 
                 type="text" 
                 placeholder="Search employee attendance..." 
                 className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-md leading-5 bg-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-lgu-500 focus:border-lgu-500 sm:text-sm"
               />
             </div>
           </div>
        </Card>
      </div>

      {/* Main Table */}
      <Card title={`Attendance Log - ${selectedDate}`}>
        <Table headers={['Employee Name', 'Department', 'AM In', 'AM Out', 'PM In', 'PM Out', 'Status']}>
           {dailyLog.map((item) => (
             <tr key={item.id} className="hover:bg-slate-50">
               <td className="px-6 py-4">
                 <div className="flex items-center">
                    <div className="h-8 w-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600 mr-3">
                      {item.firstName[0]}{item.lastName[0]}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-900">{item.lastName}, {item.firstName}</div>
                      <div className="text-xs text-slate-500">{item.position}</div>
                    </div>
                 </div>
               </td>
               <td className="px-6 py-4 text-sm text-slate-700">{item.department}</td>
               
               {/* AM Logs */}
               <td className="px-6 py-4 text-sm font-mono text-slate-600">
                 {item.attendance?.amTimeIn || <span className="text-slate-300">--:--</span>}
               </td>
               <td className="px-6 py-4 text-sm font-mono text-slate-600">
                 {item.attendance?.amTimeOut || <span className="text-slate-300">--:--</span>}
               </td>

               {/* PM Logs */}
               <td className="px-6 py-4 text-sm font-mono text-slate-600">
                 {item.attendance?.pmTimeIn || <span className="text-slate-300">--:--</span>}
               </td>
               <td className="px-6 py-4 text-sm font-mono text-slate-600">
                 {item.attendance?.pmTimeOut || <span className="text-slate-300">--:--</span>}
               </td>

               <td className="px-6 py-4">
                 {item.attendance ? (
                    <Badge color={getStatusColor(item.attendance.status)}>
                      {item.attendance.status}
                    </Badge>
                 ) : (
                    <Badge color="gray">NO LOG</Badge>
                 )}
               </td>
             </tr>
           ))}
           {dailyLog.length === 0 && (
             <tr><td colSpan={7} className="p-8 text-center text-slate-500">No records found.</td></tr>
           )}
        </Table>
      </Card>
    </div>
  );
};