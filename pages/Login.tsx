import React, { useState } from 'react';
import { Role } from '../types';
import { AuthService } from '../services/mockData';
import { Button, Input } from '../components/Shared';

interface LoginProps {
  onLogin: (user: any) => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [role, setRole] = useState<Role>(Role.EMPLOYEE);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate network delay
    setTimeout(() => {
      const user = AuthService.login(username || 'user', role);
      onLogin(user);
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden">
        <div className="bg-lgu-900 p-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-lgu-500 mb-4">
             <span className="text-2xl font-bold text-white">LGU</span>
          </div>
          <h2 className="text-2xl font-bold text-white">HRIS Connect</h2>
          <p className="text-lgu-100 mt-2">Local Government Unit HR Management</p>
        </div>
        
        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input 
              label="Username" 
              placeholder="Enter username" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <Input 
              label="Password" 
              type="password" 
              placeholder="Enter password" 
            />
            
            <div>
               <label className="block text-sm font-medium text-slate-700 mb-1">Select Role (Demo)</label>
               <select 
                 className="block w-full rounded-md border-slate-300 shadow-sm border p-2 bg-white"
                 value={role}
                 onChange={(e) => setRole(e.target.value as Role)}
               >
                 <option value={Role.ADMIN}>Administrator</option>
                 <option value={Role.HR}>HR Officer</option>
                 <option value={Role.DEPT_HEAD}>Department Head</option>
                 <option value={Role.EMPLOYEE}>Employee</option>
               </select>
               <p className="text-xs text-slate-500 mt-1">For demo purposes, select which role to simulate.</p>
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>
          
          <div className="mt-6 text-center">
            <a href="#" className="text-sm text-lgu-600 hover:underline">Forgot Password?</a>
          </div>
        </div>
      </div>
    </div>
  );
};