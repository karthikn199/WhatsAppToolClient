import React, { useState } from 'react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  ResponsiveContainer,
  Tooltip,
  Legend 
} from 'recharts';

// Sample data
const departmentData = {
  Engineering: {
    present: 45,
    absent: 5,
    subDepartments: {
      Frontend: { 
        present: 20, 
        absent: 2,
        employees: [
          { id: 1, name: "John Doe", status: "present" },
          { id: 2, name: "Jane Smith", status: "absent" }
        ]
      },
      Backend: { 
        present: 18, 
        absent: 1,
        employees: [
          { id: 3, name: "Mike Johnson", status: "present" },
          { id: 4, name: "Sarah Williams", status: "present" }
        ]
      },
      QA: { 
        present: 7, 
        absent: 2,
        employees: [
          { id: 5, name: "David Brown", status: "present" },
          { id: 6, name: "Emily Davis", status: "absent" }
        ]
      }
    },
    weeklyTrend: [
      { day: 'Mon', present: 38, absent: 2 },
      { day: 'Tue', present: 42, absent: 3 },
      { day: 'Wed', present: 45, absent: 0 },
      { day: 'Thu', present: 40, absent: 5 },
      { day: 'Fri', present: 44, absent: 1 }
    ]
  },
  Operations: {
    present: 32,
    absent: 8,
    subDepartments: {
      HR: { 
        present: 12, 
        absent: 3,
        employees: [
          { id: 7, name: "Robert Wilson", status: "present" },
          { id: 8, name: "Lisa Taylor", status: "absent" }
        ]
      },
      Admin: { 
        present: 15, 
        absent: 4,
        employees: [
          { id: 9, name: "Thomas Moore", status: "present" },
          { id: 10, name: "Karen Lee", status: "absent" }
        ]
      },
      Facilities: { 
        present: 5, 
        absent: 1,
        employees: [
          { id: 11, name: "James Anderson", status: "present" },
          { id: 12, name: "Nancy Clark", status: "present" }
        ]
      }
    },
    weeklyTrend: [
      { day: 'Mon', present: 30, absent: 5 },
      { day: 'Tue', present: 28, absent: 7 },
      { day: 'Wed', present: 32, absent: 3 },
      { day: 'Thu', present: 31, absent: 4 },
      { day: 'Fri', present: 33, absent: 2 }
    ]
  },
  Finance: {
    present: 18,
    absent: 2,
    subDepartments: {
      Accounting: { 
        present: 10, 
        absent: 1,
        employees: [
          { id: 13, name: "Paul White", status: "present" },
          { id: 14, name: "Jessica Hall", status: "present" }
        ]
      },
      Taxation: { 
        present: 5, 
        absent: 0,
        employees: [
          { id: 15, name: "Kevin Martin", status: "present" },
          { id: 16, name: "Amanda Young", status: "present" }
        ]
      },
      Audit: { 
        present: 3, 
        absent: 1,
        employees: [
          { id: 17, name: "Daniel King", status: "present" },
          { id: 18, name: "Michelle Scott", status: "absent" }
        ]
      }
    },
    weeklyTrend: [
      { day: 'Mon', present: 16, absent: 2 },
      { day: 'Tue', present: 17, absent: 1 },
      { day: 'Wed', present: 18, absent: 0 },
      { day: 'Thu', present: 17, absent: 1 },
      { day: 'Fri', present: 19, absent: 1 }
    ]
  }
};

const COLORS = {
  present: '#10B981',
  absent: '#EF4444',
  background: '#F9FAFB',
  primary: '#2563EB',
  text: '#374151'
};

const DepartmentDashboard = () => {
  const [currentView, setCurrentView] = useState('main');
  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [selectedSubDepartment, setSelectedSubDepartment] = useState(null);

  const handleDepartmentClick = (dept) => {
    setSelectedDepartment(dept);
    setCurrentView('sub');
  };

  const handleSubDepartmentClick = (subDept) => {
    setSelectedSubDepartment(subDept);
    setCurrentView('detail');
  };

  const handleBackClick = () => {
    if (currentView === 'detail') {
      setCurrentView('sub');
    } else {
      setCurrentView('main');
      setSelectedDepartment(null);
    }
  };

  // Render main departments view
  const renderMainDepartments = () => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {Object.keys(departmentData).map((dept) => {
        const data = departmentData[dept];
        const total = data.present + data.absent;
        const presentPercent = Math.round((data.present / total) * 100);
        
        return (
          <div 
            key={dept}
            className="bg-white rounded-xl shadow-md p-6 cursor-pointer transition-all hover:shadow-lg"
            onClick={() => handleDepartmentClick(dept)}
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-4">{dept}</h3>
            <div className="flex items-center justify-between mb-4">
              <div className="w-20 h-20">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Present', value: data.present },
                        { name: 'Absent', value: data.absent }
                      ]}
                      cx="50%"
                      cy="50%"
                      innerRadius={25}
                      outerRadius={40}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      <Cell fill={COLORS.present} />
                      <Cell fill={COLORS.absent} />
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="text-right">
                <p className="text-gray-600">Total: {total}</p>
                <p className="text-green-600">Present: {data.present}</p>
                <p className="text-red-600">Absent: {data.absent}</p>
              </div>
            </div>
            <div className="text-sm text-gray-500">Click to view sub-departments</div>
          </div>
        );
      })}
    </div>
  );

  // Render sub-departments view
  const renderSubDepartments = () => {
    if (!selectedDepartment) return null;
    const data = departmentData[selectedDepartment];
    
    return (
      <div>
        <button 
          onClick={handleBackClick}
          className="flex items-center text-blue-600 mb-4 hover:text-blue-800 transition-colors"
        >
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to departments
        </button>
        
        <h2 className="text-2xl font-bold text-gray-800 mb-6">{selectedDepartment}</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.keys(data.subDepartments).map((subDept) => {
            const subData = data.subDepartments[subDept];
            const total = subData.present + subData.absent;
            const presentPercent = Math.round((subData.present / total) * 100);
            
            return (
              <div 
                key={subDept}
                className="bg-white rounded-lg shadow p-5 cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => handleSubDepartmentClick(subDept)}
              >
                <h3 className="font-medium text-gray-800 mb-2">{subDept}</h3>
                <div className="w-full bg-gray-200 rounded-full h-2.5 mb-3">
                  <div 
                    className="bg-green-600 h-2.5 rounded-full" 
                    style={{ width: `${presentPercent}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-green-600">{presentPercent}% Present</span>
                  <span className="text-red-600">{100 - presentPercent}% Absent</span>
                </div>
                <div className="mt-2 text-xs text-gray-500">
                  {subData.present} present, {subData.absent} absent
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // Render detailed department view
  const renderDetailView = () => {
    if (!selectedDepartment || !selectedSubDepartment) return null;
    
    const mainDeptData = departmentData[selectedDepartment];
    const subDeptData = mainDeptData.subDepartments[selectedSubDepartment];
    const weeklyData = mainDeptData.weeklyTrend;
    
    return (
      <div>
        <button 
          onClick={handleBackClick}
          className="flex items-center text-blue-600 mb-4 hover:text-blue-800 transition-colors"
        >
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to {selectedDepartment}
        </button>
        
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              {selectedSubDepartment} ({selectedDepartment})
            </h2>
            
            <div className="flex flex-wrap gap-4 my-6">
              <div className="bg-green-50 rounded-lg p-4 flex-1 min-w-[200px]">
                <h3 className="text-gray-500 text-sm">Present</h3>
                <p className="text-3xl font-bold text-green-600">{subDeptData.present}</p>
              </div>
              
              <div className="bg-red-50 rounded-lg p-4 flex-1 min-w-[200px]">
                <h3 className="text-gray-500 text-sm">Absent</h3>
                <p className="text-3xl font-bold text-red-600">{subDeptData.absent}</p>
              </div>
              
              <div className="bg-blue-50 rounded-lg p-4 flex-1 min-w-[200px]">
                <h3 className="text-gray-500 text-sm">Total</h3>
                <p className="text-3xl font-bold text-blue-600">{subDeptData.present + subDeptData.absent}</p>
              </div>
            </div>
            
            <h3 className="font-medium text-gray-700 mb-3">Weekly Trend</h3>
            <div className="h-64 mb-8">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyData}>
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="present" fill={COLORS.present} name="Present" />
                  <Bar dataKey="absent" fill={COLORS.absent} name="Absent" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            
            <h3 className="font-medium text-gray-700 mb-3">Employee Status</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {subDeptData.employees.map((employee) => (
                    <tr key={employee.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{employee.id}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{employee.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                          ${employee.status === 'present' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                          {employee.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Department Attendance Dashboard</h1>
        
        <div className="bg-white rounded-2xl shadow-sm p-6">
          {currentView === 'main' && renderMainDepartments()}
          {currentView === 'sub' && renderSubDepartments()}
          {currentView === 'detail' && renderDetailView()}
        </div>
      </div>
    </div>
  );
};

export default DepartmentDashboard;