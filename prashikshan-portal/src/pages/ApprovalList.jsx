import React, { useState } from 'react';

const ApprovalList = ({ pendingApprovals, handleApprove, handleReject }) => {
  const [selectedStudent, setSelectedStudent] = useState(null);

  return (
    <div className="animate-in slide-in-from-bottom-4 duration-500">
      <h1 className="text-2xl font-black text-slate-800 mb-6 uppercase tracking-tighter">Awaiting Approval</h1>
      <div className="space-y-4">
        {pendingApprovals.length > 0 ? (
          pendingApprovals.map(s => (
            <div key={s.id} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all">
              <div className="flex justify-between items-center">
                {/* Clickable Info Area */}
                <div className="cursor-pointer flex-1" onClick={() => setSelectedStudent(s)}>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-black text-slate-800 text-lg hover:text-indigo-600 transition-colors">{s.name}</p>
                    <span className="text-[8px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full font-bold uppercase tracking-widest italic">Click for details</span>
                  </div>
                  <div className="flex gap-5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    <p>🏢 {s.company}</p>
                    <p>📅 Registered: {s.regDate || "N/A"}</p>
                    <p>⏳ Days: {s.daysCompleted || 0}</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button 
                    onClick={() => handleApprove(s.id)}
                    className="bg-indigo-600 text-white px-6 py-2 rounded-xl text-[10px] font-black uppercase shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-colors"
                  >
                    Approve
                  </button>
                  <button 
                    onClick={() => handleReject(s.id)}
                    className="bg-slate-100 text-slate-400 px-6 py-2 rounded-xl text-[10px] font-black uppercase hover:bg-red-50 hover:text-red-500 transition-all"
                  >
                    Reject
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white p-10 rounded-[2rem] text-center border-2 border-dashed border-slate-200">
            <p className="text-slate-400 font-bold italic text-lg uppercase tracking-widest">
              ✨ All Caught Up! No pending approvals.
            </p>
          </div>
        )}
      </div>

      {/* --- DETAILED LOG MODAL --- */}
      {selectedStudent && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
            {/* Modal Header */}
            <div className="p-8 bg-indigo-600 text-white flex justify-between items-start">
              <div>
                <h2 className="text-2xl font-black uppercase tracking-tighter">{selectedStudent.name}</h2>
                <p className="text-[10px] font-bold opacity-80 uppercase tracking-widest mt-1">Internship at {selectedStudent.company}</p>
              </div>
              <button onClick={() => setSelectedStudent(null)} className="text-white opacity-50 hover:opacity-100 text-xl font-bold transition-all">✕</button>
            </div>

            {/* Modal Content */}
            <div className="p-8 overflow-y-auto space-y-6">
              {/* Description Section */}
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                <h3 className="text-[10px] font-black text-indigo-500 uppercase tracking-widest mb-2 italic">Logger Description:</h3>
                <p className="text-slate-700 text-sm font-semibold leading-relaxed">
                  {selectedStudent.description || "No description provided."}
                </p>
              </div>

              {/* Location/GPS Section */}
              <div className="flex items-center gap-3 bg-indigo-50/50 p-4 rounded-xl">
                <span className="text-xl">📍</span>
                <div>
                  <h3 className="text-[9px] font-black text-slate-400 uppercase tracking-tighter">Verified GPS Location:</h3>
                  <p className="text-xs font-bold text-indigo-600">{selectedStudent.location || "Location not tracked."}</p>
                </div>
              </div>

              {/* Day-wise Logs Section */}
              <div>
                <h3 className="text-[10px] font-black text-slate-800 uppercase tracking-widest mb-4 border-l-4 border-indigo-500 pl-3">Daily Log History</h3>
                <div className="space-y-3">
                  {selectedStudent.logs?.map((log) => (
                    <div key={log.day} className="flex gap-4 p-4 rounded-2xl border border-slate-50 bg-white shadow-sm hover:border-indigo-100 transition-all">
                      <div className="h-10 w-10 shrink-0 bg-indigo-50 rounded-full flex items-center justify-center text-[10px] font-black text-indigo-600">
                        D{log.day}
                      </div>
                      <div>
                        <p className="text-[9px] font-black text-slate-400 uppercase">{log.date}</p>
                        <p className="text-sm text-slate-700 font-bold leading-snug mt-1">{log.activity}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 bg-slate-50 border-t border-slate-100 flex gap-3">
              <button 
                onClick={() => { handleApprove(selectedStudent.id); setSelectedStudent(null); }}
                className="flex-1 bg-indigo-600 text-white py-3 rounded-2xl font-black uppercase text-xs shadow-lg shadow-indigo-100 hover:bg-indigo-700"
              >
                Approve Logger
              </button>
              <button 
                onClick={() => setSelectedStudent(null)}
                className="px-6 py-3 font-black text-slate-400 uppercase text-[10px] hover:text-slate-600"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ApprovalList;