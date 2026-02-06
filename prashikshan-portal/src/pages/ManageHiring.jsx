import React, { useState } from 'react';

const ManageHiring = ({ applications = [], handleAction }) => {
  const [selectedStudent, setSelectedStudent] = useState(null);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <table className="w-full text-left">
        <thead className="bg-slate-50 border-b border-slate-100">
          <tr>
            <th className="p-4 text-slate-600 font-bold uppercase text-xs">Student Name</th>
            <th className="p-4 text-slate-600 font-bold uppercase text-xs">Skills</th>
            <th className="p-4 text-slate-600 font-bold uppercase text-xs">Match Score</th>
            <th className="p-4 text-slate-600 font-bold uppercase text-xs">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {applications.map((app) => (
            <tr key={app.id} className="hover:bg-slate-50 transition">
              <td 
                className="p-4 font-bold text-blue-600 cursor-pointer hover:underline"
                onClick={() => setSelectedStudent(app)}
              >
                {app.studentName}
              </td>
              <td className="p-4">
                <div className="flex flex-wrap gap-2">
                  {app.skills.map(s => (
                    <span key={s} className="bg-blue-50 text-blue-600 px-2 py-1 rounded text-[10px] font-bold border border-blue-100 uppercase">{s}</span>
                  ))}
                </div>
              </td>
              <td className="p-4 font-black text-green-600">{app.matchScore}</td>
              <td className="p-4">
                {app.status === "Pending" ? (
                  <div className="flex gap-2">
                    <button onClick={() => handleAction(app.id, 'Approved')} className="bg-green-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-green-700 transition">Approve</button>
                    <button onClick={() => handleAction(app.id, 'Rejected')} className="bg-white border border-red-200 text-red-500 px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-red-50 transition">Reject</button>
                  </div>
                ) : (
                  <span className={`px-3 py-1.5 rounded-lg text-xs font-black uppercase ${app.status === 'Approved' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {app.status}
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Student Detail Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl relative animate-in fade-in zoom-in duration-200">
            <button onClick={() => setSelectedStudent(null)} className="absolute top-4 right-4 text-gray-400 hover:text-black text-2xl">×</button>
            <h2 className="text-2xl font-bold mb-2 text-slate-800">{selectedStudent.studentName}</h2>
            <p className="text-blue-600 font-medium mb-6">Candidate Profile Detail</p>
            
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-xl">
                  <p className="text-[10px] font-bold text-gray-400 uppercase">College ID</p>
                  <p className="font-bold text-slate-700">21CS045</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-xl">
                  <p className="text-[10px] font-bold text-gray-400 uppercase">Match Score</p>
                  <p className="font-bold text-green-600">{selectedStudent.matchScore}</p>
                </div>
              </div>

              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase mb-2">Technical Expertise</p>
                <div className="flex flex-wrap gap-2">
                  {selectedStudent.skills.map(skill => (
                    <span key={skill} className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-bold">{skill}</span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase mb-2">About Candidate</p>
                <p className="text-sm text-gray-600 leading-relaxed italic">
                  "Passionate about software development and eager to learn new technologies. Looking for an opportunity to apply my skills in a real-world environment."
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageHiring;