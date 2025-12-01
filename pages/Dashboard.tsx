import React from 'react';
import { Card } from '../components/Shared';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, LineChart, Line 
} from 'recharts';
import { Users, Clock, AlertCircle, DollarSign } from 'lucide-react';

const ATTENDANCE_DATA = [
  { name: 'Mon', present: 145, late: 12, absent: 5 },
  { name: 'Tue', present: 150, late: 8, absent: 4 },
  { name: 'Wed', present: 148, late: 10, absent: 4 },
  { name: 'Thu', present: 142, late: 15, absent: 5 },
  { name: 'Fri', present: 138, late: 20, absent: 4 },
];

const LEAVE_DISTRIBUTION = [
  { name: 'Vacation', value: 35 },
  { name: 'Sick', value: 20 },
  { name: 'Emergency', value: 10 },
  { name: 'Maternity', value: 5 },
];

const PAYROLL_TREND = [
  { month: 'Jan', amount: 4.2 },
  { month: 'Feb', amount: 4.3 },
  { month: 'Mar', amount: 4.2 },
  { month: 'Apr', amount: 4.5 }, // Bonus
  { month: 'May', amount: 4.2 },
];

const COLORS = ['#0ea5e9', '#22c55e', '#eab308', '#ef4444'];

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
        <p className="text-slate-500">Welcome back! Here's what's happening in the LGU today.</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-lgu-500">
          <div className="flex items-center">
            <div className="p-3 bg-blue-50 rounded-full text-lgu-600">
              <Users size={24} />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-slate-500">Total Employees</p>
              <h3 className="text-2xl font-bold text-slate-800">162</h3>
            </div>
          </div>
        </Card>
        <Card className="border-l-4 border-l-green-500">
          <div className="flex items-center">
            <div className="p-3 bg-green-50 rounded-full text-green-600">
              <Clock size={24} />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-slate-500">On Time Today</p>
              <h3 className="text-2xl font-bold text-slate-800">145</h3>
            </div>
          </div>
        </Card>
        <Card className="border-l-4 border-l-yellow-500">
          <div className="flex items-center">
            <div className="p-3 bg-yellow-50 rounded-full text-yellow-600">
              <AlertCircle size={24} />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-slate-500">Pending Leaves</p>
              <h3 className="text-2xl font-bold text-slate-800">8</h3>
            </div>
          </div>
        </Card>
        <Card className="border-l-4 border-l-purple-500">
          <div className="flex items-center">
            <div className="p-3 bg-purple-50 rounded-full text-purple-600">
              <DollarSign size={24} />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-slate-500">Payroll Run</p>
              <h3 className="text-xl font-bold text-slate-800">Aug 15</h3>
            </div>
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Attendance Trends (Weekly)">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ATTENDANCE_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Bar dataKey="present" fill="#0ea5e9" radius={[4, 4, 0, 0]} barSize={30} />
                <Bar dataKey="late" fill="#f59e0b" radius={[4, 4, 0, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Leave Distribution">
          <div className="h-64">
             <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                 <Pie
                   data={LEAVE_DISTRIBUTION}
                   cx="50%"
                   cy="50%"
                   innerRadius={60}
                   outerRadius={80}
                   paddingAngle={5}
                   dataKey="value"
                 >
                   {LEAVE_DISTRIBUTION.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                   ))}
                 </Pie>
                 <Tooltip />
               </PieChart>
             </ResponsiveContainer>
          </div>
          <div className="flex justify-center space-x-4 text-xs text-slate-500">
            {LEAVE_DISTRIBUTION.map((item, index) => (
              <div key={item.name} className="flex items-center">
                <span className="w-2 h-2 rounded-full mr-1" style={{ backgroundColor: COLORS[index] }}></span>
                {item.name}
              </div>
            ))}
          </div>
        </Card>
      </div>
      
       <Card title="Payroll Expense Overview (Millions PHP)">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={PAYROLL_TREND}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} domain={['dataMin - 0.5', 'dataMax + 0.5']} />
                <Tooltip />
                <Line type="monotone" dataKey="amount" stroke="#6366f1" strokeWidth={3} dot={{r: 4}} activeDot={{r: 6}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
       </Card>
    </div>
  );
};