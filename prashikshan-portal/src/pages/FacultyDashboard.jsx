import React, { useState } from 'react';

const FacultyDashboard = () => {
  const [students, setStudents] = useState([
    { id: 101, name: "Arun Kumar", company: "TechCorp Solutions", progress: 85, attendance: "18/20", status: "Active" },
    { id: 102, name: "Sivani S", company: "Creative UI Lab", progress: 100, attendance: "20/20", status: "Completed" },
    { id: 103, name: "Vikram K", company: "DataSync Inc", progress: 40, attendance: "10/20", status: "On Leave" }
  ]);

  const approveCredits = (id) => {
    alert(`Credits Approved for Student ID: ${id}. Data synced with NEP Academic Bank of Credits (ABC).`);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header Section */}
        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Faculty <span className="text-indigo-600">Supervisor</span></h1>
            <p className="text-slate-500 font-medium">Monitoring Semester 5 Internship Progress (NEP 2020)</p>
          </div>
          <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm text-center">
            <p className="text-[10px] font-bold text-slate-400 uppercase">Total Mentees</p>
            <p className="text-2xl font-black text-indigo-600">{students.length}</p>
          </div>
        </div>

        {/* Student Progress Table */}
        <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="p-5 text-slate-500 font-bold uppercase text-[10px] tracking-widest">Mentee Name</th>
                <th className="p-5 text-slate-500 font-bold uppercase text-[10px] tracking-widest">Assigned Industry</th>
                <th className="p-5 text-slate-500 font-bold uppercase text-[10px] tracking-widest">Progress</th>
                <th className="p-5 text-slate-500 font-bold uppercase text-[10px] tracking-widest">NEP Credits</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {students.map((student) => (
                <tr key={student.id} className="hover:bg-indigo-50/30 transition-colors">
                  <td className="p-5">
                    <p className="font-bold text-slate-800">{student.name}</p>
                    <p className="text-[10px] text-slate-400 font-medium italic">ID: {student.id}</p>
                  </td>
                  <td className="p-5 text-sm font-semibold text-slate-600">{student.company}</td>
                  <td className="p-5">
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${student.progress === 100 ? 'bg-green-500' : 'bg-indigo-500'}`} 
                        style={{ width: `${student.progress}%` }}
                      ></div>
                    </div>
                    <p className="text-[10px] mt-1 font-bold text-slate-500">{student.progress}% Work Completed</p>
                  </td>
                  <td className="p-5">
                    {student.status === "Completed" ? (
                      <button 
                        onClick={() => approveCredits(student.id)}
                        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl text-xs font-black transition shadow-lg shadow-green-100"
                      >
                        VALIDATE & APPROVE
                      </button>
                    ) : (
                      <span className="bg-slate-100 text-slate-400 px-4 py-2 rounded-xl text-xs font-bold border border-slate-200 cursor-not-allowed">
                        IN PROGRESS
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Quick Insights Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div className="bg-indigo-600 rounded-3xl p-6 text-white shadow-xl shadow-indigo-100">
            <h3 className="text-sm font-bold opacity-80 uppercase tracking-widest mb-4">Verification Alert</h3>
            <p className="text-lg font-medium">2 Logbooks are pending for your review this week. Kindly verify for credit calculation.</p>
          </div>
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">NEP Compliance Tip</h3>
            <p className="text-slate-700 text-sm italic">"As per NEP 2020, students must complete 120 hours of field-based internship to be eligible for 4 academic credits."</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacultyDashboard;