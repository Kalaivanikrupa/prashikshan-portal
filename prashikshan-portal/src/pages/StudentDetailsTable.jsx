import React from 'react';

const StudentDetailsTable = ({ filteredStudents, filterType }) => {
  return (
    <div className="bg-white rounded-[3rem] p-8 shadow-xl border border-slate-50 animate-in fade-in duration-500">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-black text-slate-800 uppercase tracking-tighter">
          Student Details <span className="text-indigo-600 ml-2">[{filterType}]</span>
        </h2>
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
          Displaying {filteredStudents.length} Results
        </span>
      </div>

      <div className="space-y-3">
        {filteredStudents.length > 0 ? (
          filteredStudents.map(s => {
            // Check if internship is active or completed
            const isStarted = s.status !== 'Pending';
            
            // Calculate progress based on individual student's total days
            const total = s.totalDays || 30; // Defaulting to 30 if not provided
            const current = s.daysCompleted || 0;
            const progressPercent = isStarted ? Math.min(Math.round((current / total) * 100), 100) : 0;

            return (
              <div key={s.id} className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl border border-transparent hover:border-indigo-100 transition-all group">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 bg-white rounded-full flex items-center justify-center font-black text-xs text-indigo-600 shadow-sm">
                    {s.id}
                  </div>
                  <div>
                    <p className="font-black text-slate-800 group-hover:text-indigo-600 transition-colors">{s.name}</p>
                    {/* Conditional Company Name / Not in Internship */}
                    <p className={`text-[10px] font-bold uppercase ${!isStarted ? 'text-rose-400' : 'text-slate-400'}`}>
                      {!isStarted ? '🚫 Not in Internship' : `🏢 ${s.company}`}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-8">
                  {/* Days Info - Only show for started internships */}
                  <div className="text-right min-w-[70px]">
                    <p className="text-[9px] font-black text-slate-300 uppercase tracking-tighter font-bold">Days</p>
                    {isStarted ? (
                      <p className="text-[10px] font-bold text-slate-600">{current} / {total}</p>
                    ) : (
                      <p className="text-[10px] font-bold text-slate-300 italic">—</p>
                    )}
                  </div>

                  <div className="text-right">
                    <p className="text-[9px] font-black text-slate-300 uppercase mb-1 tracking-tighter">Status</p>
                    <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase ${
                      s.status === 'Active' ? 'bg-emerald-100 text-emerald-600' : 
                      s.status === 'Completed' ? 'bg-slate-200 text-slate-600' : 
                      'bg-amber-100 text-amber-600'
                    }`}>
                      {s.status === 'Pending' ? 'Not Completed' : s.status}
                    </span>
                  </div>
                  
                  {/* Progress Bar - Greyed out if not started */}
                  <div className="relative">
                    <div className="w-24 bg-slate-200 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className={`${!isStarted ? 'bg-slate-300' : 'bg-indigo-500'} h-full transition-all duration-700 ease-out`} 
                        style={{ width: `${progressPercent}%` }}
                      ></div>
                    </div>
                    {isStarted && (
                      <span className="absolute -top-4 right-0 text-[8px] font-black text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity">
                        {progressPercent}%
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center py-10 text-slate-400 font-bold uppercase">No Records Found</div>
        )}
      </div>
    </div>
  );
};

export default StudentDetailsTable;