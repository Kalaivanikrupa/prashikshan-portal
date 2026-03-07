import React from 'react';

const LogDefaultersView = ({ logDefaulters, handleSendAlert, handleRemindAll, today }) => {
  return (
    <div className="animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-2xl font-black text-red-600 uppercase">Logbook Defaulters</h1>
          <p className="text-slate-400 text-sm font-bold mt-1">Students who haven't updated their work log today ({today})</p>
        </div>
        
        <button 
          onClick={handleRemindAll}
          disabled={logDefaulters.length === 0}
          className={`bg-red-500 text-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-red-100 transition-all 
            ${logDefaulters.length > 0 ? 'animate-bounce hover:bg-red-600 active:scale-95' : 'opacity-50 cursor-not-allowed'}`}
        >
          Remind All
        </button>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-xl border border-red-50 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-red-50/50 border-b border-red-100">
            <tr>
              <th className="p-6 text-[10px] font-black text-red-400 uppercase">Student Name</th>
              <th className="p-6 text-[10px] font-black text-red-400 uppercase text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {logDefaulters.length > 0 ? (
              logDefaulters.map(s => (
                <tr key={s.id} className="hover:bg-red-50/20 transition-all">
                  <td className="p-6">
                    <p className="font-black text-slate-800">{s.name}</p>
                    <p className="text-[10px] font-bold text-slate-400">{s.company}</p>
                  </td>
                  <td className="p-6 text-right">
                    <button 
                      onClick={() => handleSendAlert(s.id)}
                      className={`px-5 py-2 rounded-xl text-[10px] font-black transition-all ${s.isAlerted ? 'bg-green-100 text-green-600 cursor-default' : 'bg-slate-900 text-white hover:bg-red-600'}`}
                    >
                      {s.isAlerted ? "SENT ✓" : "SEND ALERT"}
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="2" className="p-20 text-center">
                  <p className="text-slate-400 font-bold italic text-lg uppercase tracking-widest">
                    🌟 Zero Defaulters! Great Discipline.
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LogDefaultersView;