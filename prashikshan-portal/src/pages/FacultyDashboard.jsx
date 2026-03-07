import React, { useState } from 'react';
import ApprovalList from './ApprovalList';
import LogDefaultersView from './LogDefaultersView';
import StatsCard from './StatsCard';
import StudentDetailsTable from './StudentDetailsTable';

const FacultyDashboard = () => {
  // --- NEW MAPPING CONFIG ---
  const [facultyProfile] = useState({
    name: "Dr. Rajesh Kumar",
    dept: "CSE" // Faculty belongs to CSE
  });

  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLoggerOpen, setIsLoggerOpen] = useState(true);
  const [filterType, setFilterType] = useState('ALL'); 

  const [students, setStudents] = useState([
    // Added 'dept' to map with faculty
    { id: 101, name: "Arun Kumar", company: "TechCorp", status: "Active", dept: "CSE", lastLogDate: "2026-03-06", daysCompleted: 15, totalDays: 45, isAlerted: false },
    { id: 102, name: "Sivani S", company: "Creative UI", status: "Completed", dept: "CSE", lastLogDate: "2026-03-05", daysCompleted: 60, totalDays: 60, isAlerted: false },
    { id: 103, name: "Vikram K", company: "DataSync Inc", status: "Active", dept: "ECE", lastLogDate: "2026-03-04", daysCompleted: 8, totalDays: 30, isAlerted: false }, 
    { id: 104, name: "Kalaivani S", company: "ZOHO", status: "Pending", dept: "CSE", lastLogDate: null, daysCompleted: 0, totalDays: 45, isAlerted: false },
    { id: 105, name: "Rahul V", company: "Amazon", status: "Active", dept: "MECH", lastLogDate: "2026-03-06", daysCompleted: 20, totalDays: 30, isAlerted: false }, 
  ]);

  const today = "2026-03-06"; 

  // --- MAPPING LOGIC START ---
  // Only students who belong to the same department as the faculty
  const mappedStudents = students.filter(s => s.dept === facultyProfile.dept);
  // --- MAPPING LOGIC END ---

  // --- STATS LOGIC (Now using mappedStudents) ---
  const totalStudents = mappedStudents.length;
  const inInternship = mappedStudents.filter(s => s.status === "Active").length;
  const notInInternship = mappedStudents.filter(s => s.status === "Pending").length;
  const completedInternship = mappedStudents.filter(s => s.status === "Completed").length;

  const logDefaulters = mappedStudents.filter(s => s.status === "Active" && s.lastLogDate !== today);
  const pendingApprovals = mappedStudents.filter(s => s.status === "Pending");

  // --- FILTERING LOGIC (Now using mappedStudents) ---
  const getFilteredData = () => {
    let data = mappedStudents;
    if (filterType === 'ACTIVE') data = mappedStudents.filter(s => s.status === 'Active');
    if (filterType === 'PENDING') data = mappedStudents.filter(s => s.status === 'Pending');
    if (filterType === 'COMPLETED') data = mappedStudents.filter(s => s.status === 'Completed');
    return data;
  };

  const handleApprove = (id) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, status: "Active" } : s));
    alert("Internship Approved Successfully!");
  };

  const handleSendAlert = (id) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, isAlerted: true } : s));
    alert("Alert sent to the student!");
  };

  return (
    <div className="flex min-h-screen bg-[#f8fafc] font-sans">
      
      {/* SIDEBAR */}
      <div className="w-72 bg-slate-900 text-white p-6 shadow-2xl flex flex-col fixed h-full z-10">
        <h2 className="text-2xl font-black mb-1 italic tracking-tighter text-indigo-400 uppercase">Prashikshan</h2>
        {/* Added Dept display below logo */}
        <p className="text-[10px] font-bold text-slate-500 mb-10 tracking-widest uppercase">Department: {facultyProfile.dept}</p>
        
        <nav className="space-y-3 flex-1 text-sm font-bold">
          <div 
            onClick={() => {setActiveTab('dashboard'); setIsLoggerOpen(false);}}
            className={`p-4 rounded-2xl cursor-pointer flex items-center gap-3 transition-all ${
              activeTab === 'dashboard' ? 'bg-indigo-600 shadow-lg' : 'text-slate-400 hover:bg-slate-800'
            }`}
          >
            🏠 Dashboard Overview
          </div>

          <div>
            <div 
              onClick={() => setIsLoggerOpen(!isLoggerOpen)} 
              className="p-4 rounded-2xl cursor-pointer flex items-center justify-between text-slate-400 hover:bg-slate-800"
            >
              <div className="flex items-center gap-3">📝 Logger Management</div>
              <span className={`transition-transform duration-300 ${isLoggerOpen ? 'rotate-180' : ''}`}>▼</span>
            </div>

            {isLoggerOpen && (
              <div className="ml-6 mt-2 space-y-1 border-l-2 border-slate-700 pl-4 animate-in slide-in-from-top-2">
                <button 
                  onClick={() => setActiveTab('approval-list')} 
                  className={`w-full text-left p-3 rounded-xl text-[10px] font-black uppercase transition-colors ${
                    activeTab === 'approval-list' ? 'text-indigo-400 bg-indigo-500/10' : 'text-slate-500 hover:text-white'
                  }`}
                >
                  • Approval List ({pendingApprovals.length})
                </button>
                <button 
                  onClick={() => setActiveTab('log-defaulters')} 
                  className={`w-full text-left p-3 rounded-xl text-[10px] font-black uppercase transition-colors ${
                    activeTab === 'log-defaulters' ? 'text-red-400 bg-red-500/10' : 'text-slate-500 hover:text-white'
                  }`}
                >
                  • Log Defaulters ({logDefaulters.length})
                </button>
              </div>
            )}
          </div>
        </nav>

        <div className="pt-6 border-t border-slate-800">
           <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Faculty Access</p>
           <p className="text-xs font-black text-slate-300 mt-1">{facultyProfile.name}</p>
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 ml-72 p-10">
        
        {activeTab === 'dashboard' && (
          <div className="animate-in fade-in duration-500">
            <header className="mb-10">
              <h1 className="text-3xl font-black text-slate-800 mb-1 uppercase tracking-tight">Main Dashboard</h1>
              {/* Updated subtitle to show dynamic dept */}
              <p className="text-slate-400 font-bold text-xs tracking-[0.2em]">STATISTICS & STUDENT DETAILS ({facultyProfile.dept})</p>
            </header>

            <div className="grid grid-cols-2 gap-6 mb-12">
              <StatsCard 
                title="Total Registered" 
                count={totalStudents} 
                subtitle={`Total ${facultyProfile.dept} Students`}
                isActive={filterType === 'ALL'} 
                onClick={() => setFilterType('ALL')}
                activeBg="bg-indigo-600" 
                activeBorder="border-indigo-600" 
                activeText="text-indigo-200"
              />
              <StatsCard 
                title="In Internship" 
                count={inInternship} 
                subtitle="Currently active"
                isActive={filterType === 'ACTIVE'} 
                onClick={() => setFilterType('ACTIVE')}
                activeBg="bg-emerald-600" 
                activeBorder="border-emerald-600" 
                activeText="text-emerald-100"
              />
              <StatsCard 
                title="Not In Internship" 
                count={notInInternship} 
                subtitle="Awaiting approval"
                isActive={filterType === 'PENDING'} 
                onClick={() => setFilterType('PENDING')}
                activeBg="bg-amber-500" 
                activeBorder="border-amber-500" 
                activeText="text-amber-100"
              />
              <StatsCard 
                title="Internship Completed" 
                count={completedInternship} 
                subtitle="Successfully finished"
                isActive={filterType === 'COMPLETED'} 
                onClick={() => setFilterType('COMPLETED')}
                activeBg="bg-slate-800" 
                activeBorder="border-slate-800" 
                activeText="text-slate-400"
              />
            </div>

            <StudentDetailsTable 
              filteredStudents={getFilteredData()} 
              filterType={filterType} 
            />
          </div>
        )}

        {activeTab === 'approval-list' && (
          <ApprovalList 
            pendingApprovals={pendingApprovals} 
            handleApprove={handleApprove} 
          />
        )}

        {activeTab === 'log-defaulters' && (
          <LogDefaultersView 
            logDefaulters={logDefaulters} 
            handleSendAlert={handleSendAlert} 
            today={today} 
          />
        )}
        
      </div>
    </div>
  );
};

export default FacultyDashboard;