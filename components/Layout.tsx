import React, { useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { 
  Users, LayoutDashboard, Calendar, DollarSign, 
  Briefcase, FileText, Settings, LogOut, Menu, X, Award
} from 'lucide-react';
import { Role, User, NavItem } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  user: User;
  onLogout: () => void;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} />, allowedRoles: [Role.ADMIN, Role.HR, Role.DEPT_HEAD, Role.EMPLOYEE] },
  { label: 'Employees', path: '/employees', icon: <Users size={20} />, allowedRoles: [Role.ADMIN, Role.HR, Role.DEPT_HEAD] },
  { label: 'Attendance', path: '/attendance', icon: <FileText size={20} />, allowedRoles: [Role.ADMIN, Role.HR, Role.DEPT_HEAD, Role.EMPLOYEE] },
  { label: 'Leave', path: '/leave', icon: <Calendar size={20} />, allowedRoles: [Role.ADMIN, Role.HR, Role.DEPT_HEAD, Role.EMPLOYEE] },
  { label: 'Payroll', path: '/payroll', icon: <DollarSign size={20} />, allowedRoles: [Role.ADMIN, Role.HR] },
  { label: 'Recruitment', path: '/recruitment', icon: <Briefcase size={20} />, allowedRoles: [Role.ADMIN, Role.HR] },
  { label: 'Performance', path: '/performance', icon: <Award size={20} />, allowedRoles: [Role.ADMIN, Role.HR, Role.DEPT_HEAD] },
  { label: 'Settings', path: '/settings', icon: <Settings size={20} />, allowedRoles: [Role.ADMIN] },
];

export const Layout: React.FC<LayoutProps> = ({ children, user, onLogout }) => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const toggleSidebar = () => setSidebarOpen(!isSidebarOpen);

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      {/* Sidebar Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-800 bg-opacity-50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-30 w-64 bg-slate-900 text-white transform transition-transform duration-200 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:inset-0 shadow-xl
      `}>
        <div className="flex items-center justify-between h-16 px-6 bg-slate-950">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-lgu-500 rounded-lg flex items-center justify-center">
              <span className="font-bold text-white">HR</span>
            </div>
            <span className="text-lg font-bold tracking-tight">LGU Connect</span>
          </div>
          <button onClick={toggleSidebar} className="lg:hidden text-slate-400 hover:text-white">
            <X size={24} />
          </button>
        </div>

        <div className="px-4 py-6">
          <div className="flex items-center p-3 mb-6 bg-slate-800 rounded-lg">
             <img 
               src={user.avatarUrl || `https://ui-avatars.com/api/?name=${user.name}&background=0ea5e9&color=fff`} 
               alt="Profile" 
               className="w-10 h-10 rounded-full border-2 border-slate-600"
             />
             <div className="ml-3 overflow-hidden">
               <p className="text-sm font-medium text-white truncate">{user.name}</p>
               <p className="text-xs text-slate-400 truncate capitalize">{user.role.replace('_', ' ').toLowerCase()}</p>
             </div>
          </div>

          <nav className="space-y-1">
            {NAV_ITEMS.filter(item => item.allowedRoles.includes(user.role)).map((item) => {
              const isActive = location.pathname.startsWith(item.path);
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                    isActive 
                      ? 'bg-lgu-600 text-white' 
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <span className="mr-3">{item.icon}</span>
                  {item.label}
                </NavLink>
              );
            })}
          </nav>
        </div>
        
        <div className="absolute bottom-0 left-0 w-full p-4 border-t border-slate-800">
           <button 
             onClick={onLogout}
             className="flex items-center w-full px-3 py-2 text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-800 rounded-md transition-colors"
           >
             <LogOut size={20} className="mr-3" />
             Sign Out
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="bg-white shadow-sm h-16 flex items-center justify-between px-4 lg:px-8">
           <button onClick={toggleSidebar} className="text-slate-500 lg:hidden">
             <Menu size={24} />
           </button>
           <div className="flex-1"></div>
           <div className="flex items-center space-x-4">
             {/* Add notifications or other header items here */}
             <span className="text-xs text-slate-400 hidden sm:block">System Status: Online</span>
           </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};