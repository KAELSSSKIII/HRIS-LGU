import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Employees } from './pages/Employees';
import { Leave } from './pages/Leave';
import { Recruitment } from './pages/Recruitment';
import { Attendance } from './pages/Attendance';
import { Login } from './pages/Login';
import { User } from './types';

// Placeholder for other pages to ensure routing works
const PlaceholderPage: React.FC<{ title: string }> = ({ title }) => (
  <div className="p-12 text-center border-2 border-dashed border-slate-300 rounded-lg">
    <h2 className="text-2xl font-bold text-slate-400 mb-2">{title}</h2>
    <p className="text-slate-500">This module is under construction.</p>
  </div>
);

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <HashRouter>
      <Routes>
        <Route path="/login" element={
          !user ? <Login onLogin={handleLogin} /> : <Navigate to="/dashboard" />
        } />

        <Route path="/" element={
          user ? <Layout user={user} onLogout={handleLogout}><Dashboard /></Layout> : <Navigate to="/login" />
        } />
        
        <Route path="/dashboard" element={
          user ? <Layout user={user} onLogout={handleLogout}><Dashboard /></Layout> : <Navigate to="/login" />
        } />
        
        <Route path="/employees" element={
          user ? <Layout user={user} onLogout={handleLogout}><Employees /></Layout> : <Navigate to="/login" />
        } />

        <Route path="/attendance" element={
          user ? <Layout user={user} onLogout={handleLogout}><Attendance /></Layout> : <Navigate to="/login" />
        } />

        <Route path="/leave" element={
          user ? <Layout user={user} onLogout={handleLogout}><Leave /></Layout> : <Navigate to="/login" />
        } />

        <Route path="/payroll" element={
          user ? <Layout user={user} onLogout={handleLogout}><PlaceholderPage title="Payroll Management" /></Layout> : <Navigate to="/login" />
        } />

        <Route path="/recruitment" element={
          user ? <Layout user={user} onLogout={handleLogout}><Recruitment /></Layout> : <Navigate to="/login" />
        } />

        <Route path="/performance" element={
          user ? <Layout user={user} onLogout={handleLogout}><PlaceholderPage title="Performance Evaluation" /></Layout> : <Navigate to="/login" />
        } />

         <Route path="/settings" element={
          user ? <Layout user={user} onLogout={handleLogout}><PlaceholderPage title="System Settings" /></Layout> : <Navigate to="/login" />
        } />

      </Routes>
    </HashRouter>
  );
};

export default App;