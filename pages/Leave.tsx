import React, { useState } from 'react';
import { Card, Button, Table, Badge, Input } from '../components/Shared';
import { LeaveService } from '../services/mockData';
import { LeaveRequest, LeaveStatus } from '../types';
import { Check, X, Calendar as CalendarIcon } from 'lucide-react';

export const Leave: React.FC = () => {
  const [leaves, setLeaves] = useState<LeaveRequest[]>(LeaveService.getAll());
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    type: 'Vacation',
    startDate: '',
    endDate: '',
    reason: ''
  });

  const handleAction = (id: string, status: LeaveStatus) => {
    LeaveService.updateStatus(id, status);
    // Refresh list
    setLeaves([...LeaveService.getAll()]);
  };

  const getStatusColor = (status: LeaveStatus) => {
    switch (status) {
      case LeaveStatus.APPROVED: return 'green';
      case LeaveStatus.REJECTED: return 'red';
      default: return 'yellow';
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.startDate || !formData.endDate || !formData.reason) {
      alert("Please complete all required fields.");
      return;
    }

    const newLeave: LeaveRequest = {
      id: `LR-${Date.now()}`,
      employeeId: 'EMP-001', // Mocking current user (Maria Santos)
      employeeName: 'Maria Santos',
      type: formData.type as any,
      startDate: formData.startDate,
      endDate: formData.endDate,
      reason: formData.reason,
      status: LeaveStatus.PENDING,
      appliedDate: new Date().toISOString().split('T')[0]
    };

    LeaveService.create(newLeave);
    setLeaves([...LeaveService.getAll()]);
    setIsApplyModalOpen(false);
    setFormData({ type: 'Vacation', startDate: '', endDate: '', reason: '' });
  };

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-center">
        <div>
           <h1 className="text-2xl font-bold text-slate-900">Leave Management</h1>
           <p className="text-slate-500">Review and approve leave applications.</p>
        </div>
        <Button onClick={() => setIsApplyModalOpen(true)}>
          <CalendarIcon size={16} className="mr-2" />
          Apply for Leave
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card title="Recent Applications">
             <Table headers={['Employee', 'Type', 'Dates', 'Status', 'Actions']}>
                {leaves.map((leave) => (
                  <tr key={leave.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-slate-900">{leave.employeeName}</div>
                      <div className="text-xs text-slate-500">Filed: {leave.appliedDate}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-700">{leave.type}</td>
                    <td className="px-6 py-4 text-sm text-slate-700">
                      {leave.startDate} to {leave.endDate}
                    </td>
                    <td className="px-6 py-4">
                      <Badge color={getStatusColor(leave.status)}>{leave.status}</Badge>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      {leave.status === LeaveStatus.PENDING && (
                        <div className="flex space-x-2">
                          <button onClick={() => handleAction(leave.id, LeaveStatus.APPROVED)} className="p-1 rounded bg-green-100 text-green-700 hover:bg-green-200" title="Approve">
                            <Check size={16} />
                          </button>
                          <button onClick={() => handleAction(leave.id, LeaveStatus.REJECTED)} className="p-1 rounded bg-red-100 text-red-700 hover:bg-red-200" title="Reject">
                            <X size={16} />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
                {leaves.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-slate-500">No applications found.</td>
                  </tr>
                )}
             </Table>
          </Card>
        </div>

        <div className="space-y-6">
          <Card title="Quick Policy">
             <ul className="space-y-3 text-sm text-slate-600">
               <li className="flex items-start">
                 <span className="mr-2 text-lgu-500">•</span>
                 Sick leave must be filed immediately upon return.
               </li>
               <li className="flex items-start">
                 <span className="mr-2 text-lgu-500">•</span>
                 Vacation leave requires 5 days prior notice.
               </li>
               <li className="flex items-start">
                 <span className="mr-2 text-lgu-500">•</span>
                 Maximum of 15 days forced leave per year.
               </li>
             </ul>
          </Card>
          
          <Card title="Pending Approvals">
             <div className="text-center py-8">
               <span className="text-4xl font-bold text-slate-800">
                 {leaves.filter(l => l.status === LeaveStatus.PENDING).length}
               </span>
               <p className="text-sm text-slate-500 mt-2">Requests waiting for action</p>
             </div>
          </Card>
        </div>
      </div>

      {/* Apply Leave Modal */}
      {isApplyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900 bg-opacity-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg p-6 animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-xl font-bold text-slate-800">Apply for Leave</h2>
                <p className="text-sm text-slate-500">Submit a new leave request.</p>
              </div>
              <button onClick={() => setIsApplyModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Leave Type</label>
                <select 
                  name="type" 
                  value={formData.type} 
                  onChange={handleInputChange}
                  className="block w-full rounded-md border-slate-300 shadow-sm border p-2 focus:ring-lgu-500 focus:border-lgu-500 sm:text-sm bg-white"
                >
                  <option value="Vacation">Vacation Leave</option>
                  <option value="Sick">Sick Leave</option>
                  <option value="Emergency">Emergency Leave</option>
                  <option value="Maternity/Paternity">Maternity/Paternity Leave</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input 
                  label="Start Date" 
                  type="date" 
                  name="startDate" 
                  value={formData.startDate} 
                  onChange={handleInputChange} 
                  required
                />
                <Input 
                  label="End Date" 
                  type="date" 
                  name="endDate" 
                  value={formData.endDate} 
                  onChange={handleInputChange} 
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Reason for Leave</label>
                <textarea
                  name="reason"
                  rows={3}
                  value={formData.reason}
                  onChange={handleInputChange}
                  placeholder="Please state the reason..."
                  className="block w-full rounded-md border-slate-300 shadow-sm border p-2 focus:ring-lgu-500 focus:border-lgu-500 sm:text-sm"
                  required
                />
              </div>

              <div className="pt-4 flex justify-end space-x-3 border-t border-slate-100 mt-4">
                <Button type="button" variant="secondary" onClick={() => setIsApplyModalOpen(false)}>Cancel</Button>
                <Button type="submit">Submit Application</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};