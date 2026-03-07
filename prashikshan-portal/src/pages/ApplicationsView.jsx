import React from 'react';

const ApplicationsView = () => {
  // Mock data representing different stages of applications
  const applicationHistory = [
    {
      id: 1,
      company: "ZOHO",
      role: "Frontend Intern",
      status: "Ongoing", // ongoing, pending, approved, rejected
      daysCompleted: 15,
      totalDays: 45,
      creditsEarned: 1.5,
      totalCredits: 4.0,
      appliedDate: "12 Feb 2026"
    },
    {
      id: 2,
      company: "TCS",
      role: "Data Analyst",
      status: "Pending",
      daysCompleted: 0,
      totalDays: 60,
      creditsEarned: 0,
      totalCredits: 6.0,
      appliedDate: "05 Feb 2026"
    }
  ];

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Ongoing': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Approved': return 'bg-green-100 text-green-700 border-green-200';
      case 'Pending': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
        <h2 className="text-2xl font-black text-slate-800 mb-8 italic">Internship Journey</h2>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-separate border-spacing-y-4">
            <thead>
              <tr className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
                <th className="px-6 py-2">Company & Role</th>
                <th className="px-6 py-2">Status</th>
                <th className="px-6 py-2 text-center">Completion</th>
                <th className="px-6 py-2 text-right">Credits Gained</th>
              </tr>
            </thead>
            <tbody>
              {applicationHistory.map((app) => (
                <tr key={app.id} className="bg-slate-50 hover:bg-white hover:shadow-xl hover:scale-[1.01] transition-all duration-300 group">
                  {/* Company Info */}
                  <td className="px-6 py-6 rounded-l-[2rem]">
                    <p className="font-black text-slate-800 text-lg group-hover:text-blue-600 transition-colors">{app.company}</p>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-tighter">{app.role}</p>
                  </td>

                  {/* Status Badge */}
                  <td className="px-6 py-6">
                    <span className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border ${getStatusStyle(app.status)}`}>
                      {app.status}
                    </span>
                  </td>

                  {/* Progress / Days Completed */}
                  <td className="px-6 py-6">
                    <div className="flex flex-col items-center">
                      <div className="flex justify-between w-32 mb-1 text-[9px] font-black text-slate-400">
                        <span>{app.daysCompleted} DAYS</span>
                        <span>{app.totalDays} TOTAL</span>
                      </div>
                      <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="bg-blue-600 h-full rounded-full transition-all duration-1000" 
                          style={{ width: `${(app.daysCompleted / app.totalDays) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>

                  {/* Credits Section */}
                  <td className="px-6 py-6 text-right rounded-r-[2rem]">
                    <div className="inline-block bg-indigo-600 text-white px-4 py-2 rounded-2xl shadow-lg shadow-indigo-100">
                       <p className="text-[8px] font-black opacity-70 uppercase tracking-tighter">NEP Credits</p>
                       <p className="text-sm font-black">{app.creditsEarned} <span className="text-[10px] opacity-60">/ {app.totalCredits}</span></p>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Info Tip */}
        <div className="mt-8 p-4 bg-blue-50 rounded-2xl border border-blue-100 flex items-center gap-3">
          <span className="text-xl">💡</span>
          <p className="text-xs font-bold text-blue-700 italic">
            Note: Credits are automatically updated based on your approved daily logs in the Logbook section.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ApplicationsView;