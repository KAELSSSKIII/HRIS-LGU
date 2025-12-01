import React, { useState } from 'react';
import { Card, Button, Table, Badge, Input } from '../components/Shared';
import { EmployeeService } from '../services/mockData';
import { Employee, EmploymentStatus } from '../types';
import { Plus, Edit2, Trash2 } from 'lucide-react';

export const Employees: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>(EmployeeService.getAll());
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Initial Form State
  const initialFormState: Partial<Employee> = {
    firstName: '',
    lastName: '',
    email: '',
    position: '',
    department: 'Mayor\'s Office',
    dateHired: new Date().toISOString().split('T')[0],
    status: EmploymentStatus.REGULAR,
    salary: 0,
    contactNumber: '',
    leaveBalance: { vacation: 15, sick: 15 }
  };
  
  const [formData, setFormData] = useState<Partial<Employee>>(initialFormState);

  // Basic filter
  const filteredEmployees = employees.filter(e => 
    e.lastName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    e.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.position.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id: string) => {
    if(window.confirm('Are you sure you want to delete this record?')) {
        const newDetails = employees.filter(e => e.id !== id);
        setEmployees(newDetails);
        // In a real app, call EmployeeService.delete(id) here
    }
  }

  const getStatusColor = (status: EmploymentStatus) => {
    switch (status) {
      case EmploymentStatus.REGULAR: return 'green';
      case EmploymentStatus.CASUAL: return 'yellow';
      case EmploymentStatus.JOB_ORDER: return 'blue';
      default: return 'gray';
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'salary' ? parseFloat(value) || 0 : value
    }));
  };

  const handleSave = () => {
    // Simple validation
    if(!formData.firstName || !formData.lastName || !formData.email) {
      alert("Please fill in all required fields (First Name, Last Name, Email).");
      return;
    }

    const newEmployee: Employee = {
      id: `EMP-${Date.now()}`,
      firstName: formData.firstName!,
      lastName: formData.lastName!,
      email: formData.email!,
      position: formData.position || 'Unassigned',
      department: formData.department || 'Unassigned',
      dateHired: formData.dateHired || new Date().toISOString().split('T')[0],
      status: (formData.status as EmploymentStatus) || EmploymentStatus.REGULAR,
      salary: formData.salary || 0,
      contactNumber: formData.contactNumber || '',
      leaveBalance: { vacation: 15, sick: 15 } // Default values
    };

    EmployeeService.create(newEmployee);
    setEmployees([...employees, newEmployee]);
    setFormData(initialFormState);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
           <h1 className="text-2xl font-bold text-slate-900">Employee Management</h1>
           <p className="text-slate-500">Manage 201 files and employee records.</p>
        </div>
        <Button onClick={() => { setFormData(initialFormState); setIsModalOpen(true); }}>
          <Plus size={16} className="mr-2" /> Add Employee
        </Button>
      </div>

      <Card>
        <div className="mb-4">
          <Input 
            placeholder="Search by name or position..." 
            value={searchTerm} 
            onChange={(e) => setSearchTerm(e.target.value)}
            className="max-w-md"
          />
        </div>

        <Table headers={['Name', 'Position', 'Department', 'Status', 'Date Hired', 'Actions']}>
          {filteredEmployees.map((emp) => (
            <tr key={emp.id} className="hover:bg-slate-50 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-10 w-10">
                    <div className="h-10 w-10 rounded-full bg-lgu-100 flex items-center justify-center text-lgu-600 font-bold">
                      {emp.firstName[0]}{emp.lastName[0]}
                    </div>
                  </div>
                  <div className="ml-4">
                    <div className="text-sm font-medium text-slate-900">{emp.lastName}, {emp.firstName}</div>
                    <div className="text-sm text-slate-500">{emp.email}</div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">{emp.position}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">{emp.department}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <Badge color={getStatusColor(emp.status)}>{emp.status.replace('_', ' ')}</Badge>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">{emp.dateHired}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <button className="text-indigo-600 hover:text-indigo-900 mr-3"><Edit2 size={16} /></button>
                <button className="text-red-600 hover:text-red-900" onClick={() => handleDelete(emp.id)}><Trash2 size={16} /></button>
              </td>
            </tr>
          ))}
          {filteredEmployees.length === 0 && (
            <tr>
              <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                No employees found matching your search.
              </td>
            </tr>
          )}
        </Table>
      </Card>
      
      {/* Add Employee Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900 bg-opacity-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl p-6 my-8">
            <h2 className="text-xl font-bold mb-4 text-slate-800">Add New Employee</h2>
            <div className="space-y-4">
               {/* Personal Info */}
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <Input name="firstName" label="First Name" placeholder="Juan" value={formData.firstName} onChange={handleInputChange} />
                 <Input name="lastName" label="Last Name" placeholder="Dela Cruz" value={formData.lastName} onChange={handleInputChange} />
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input name="email" label="Email Address" type="email" placeholder="email@lgu.gov.ph" value={formData.email} onChange={handleInputChange} />
                  <Input name="contactNumber" label="Contact Number" placeholder="0917-XXX-XXXX" value={formData.contactNumber} onChange={handleInputChange} />
               </div>

               <hr className="border-slate-200 my-2" />
               
               {/* Employment Info */}
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Department</label>
                    <select 
                      name="department"
                      className="block w-full rounded-md border-slate-300 shadow-sm border p-2 focus:ring-lgu-500 focus:border-lgu-500"
                      value={formData.department}
                      onChange={handleInputChange}
                    >
                       <option value="Mayor's Office">Mayor's Office</option>
                       <option value="Human Resources">Human Resources</option>
                       <option value="Engineering">Engineering</option>
                       <option value="Treasury">Treasury</option>
                       <option value="Social Welfare">Social Welfare</option>
                       <option value="Health Office">Health Office</option>
                    </select>
                  </div>
                   <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Employment Status</label>
                    <select 
                      name="status"
                      className="block w-full rounded-md border-slate-300 shadow-sm border p-2 focus:ring-lgu-500 focus:border-lgu-500"
                      value={formData.status}
                      onChange={handleInputChange}
                    >
                       <option value={EmploymentStatus.REGULAR}>Regular</option>
                       <option value={EmploymentStatus.CASUAL}>Casual</option>
                       <option value={EmploymentStatus.JOB_ORDER}>Job Order</option>
                       <option value={EmploymentStatus.CONTRACT_OF_SERVICE}>Contract of Service</option>
                    </select>
                  </div>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input name="position" label="Position Title" placeholder="e.g. Administrative Assistant III" value={formData.position} onChange={handleInputChange} />
                  <Input name="dateHired" label="Date Hired" type="date" value={formData.dateHired} onChange={handleInputChange} />
               </div>
               
               <div>
                  <Input name="salary" label="Monthly Salary (PHP)" type="number" placeholder="25000" value={formData.salary} onChange={handleInputChange} />
               </div>
            </div>
            
            <div className="mt-8 flex justify-end space-x-3 pt-4 border-t border-slate-100">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
              <Button onClick={handleSave}>Save Record</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};