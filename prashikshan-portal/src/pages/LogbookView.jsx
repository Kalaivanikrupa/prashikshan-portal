import React, { useState, useEffect } from 'react';

const LogbookView = ({ internshipDuration = 45 }) => {
  const [showForm, setShowForm] = useState(false);
  
  // 1. Initial State with Mock Data
  const [logs, setLogs] = useState([
    { day: "Day 1", date: "01 Mar 2026", work: "Initial orientation and setup.", status: "Verified", comments: "Clear description.", address: "DLF IT Park, Chennai" },
    { day: "Day 2", date: "02 Mar 2026", work: "Learned project architecture.", status: "Pending", comments: "Waiting for review", address: "DLF IT Park, Chennai" },
  ]);

  // 2. Logic to check if Report can be downloaded
  // Only enabled if Verified Logs == Internship Duration
  const verifiedCount = logs.filter(item => item.status === "Verified").length;
  const isDownloadEnabled = verifiedCount === internshipDuration;
  const progressPercentage = (verifiedCount / internshipDuration) * 100;

  const [log, setLog] = useState({
    day: `Day ${logs.length + 1}`,
    work: "",
    location: "Fetching GPS...",
    address: "Identifying Place...",
    time: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        setLog(prev => ({ ...prev, location: `${lat.toFixed(4)}, ${lng.toFixed(4)}` }));

        try {
          const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`);
          const data = await res.json();
          setLog(prev => ({ ...prev, address: data.display_name.split(',').slice(0, 2).join(',') }));
        } catch (e) { setLog(prev => ({ ...prev, address: "Location Found" })); }
      }, 
      (err) => { console.error(err); }, 
      { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
      );
    }
  };

  useEffect(() => {
    if (showForm) {
      const now = new Date();
      setLog(prev => ({ ...prev, time: now.toLocaleString(), day: `Day ${logs.length + 1}` }));
      fetchLocation();
    }
  }, [showForm, logs.length]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      const newEntry = {
        day: log.day,
        date: new Date().toLocaleDateString(),
        work: log.work,
        status: "Pending",
        comments: "Waiting for review",
        address: log.address
      };
      setLogs([newEntry, ...logs]);
      setIsSubmitting(false);
      setShowForm(false);
      setLog(prev => ({...prev, work: ""})); 
    }, 1500);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      {/* 1. Progress & Milestone Tracker */}
      <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
        <div className="flex justify-between items-end mb-4">
          <div>
            <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] mb-1">NEP Compliance Progress</p>
            <h3 className="text-2xl font-black text-slate-800 italic">Internship Milestone</h3>
          </div>
          <div className="text-right">
            <span className="text-3xl font-black text-slate-800">{verifiedCount}</span>
            <span className="text-slate-400 font-bold"> / {internshipDuration} Days Verified</span>
          </div>
        </div>
        <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden border-4 border-slate-50">
          <div 
            className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-1000 ease-out"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>

      {/* 2. Top Action Bar */}
      <div className="flex justify-between items-center bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100">
        <div className="flex items-center gap-3">
            <button 
                disabled={!isDownloadEnabled}
                className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-black text-xs transition-all ${
                    isDownloadEnabled 
                    ? 'bg-green-600 text-white shadow-lg hover:bg-green-700 cursor-pointer' 
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed border-2 border-dashed border-slate-200'
                }`}
            >
                {isDownloadEnabled ? "📥 DOWNLOAD FINAL REPORT" : "🔒 REPORT LOCKED"}
            </button>
            {!isDownloadEnabled && (
                <p className="text-[9px] font-bold text-slate-400 uppercase max-w-[140px] leading-tight">
                    Complete all days and get <span className="text-blue-600">Faculty Approval</span> to unlock.
                </p>
            )}
        </div>

        <button 
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-8 py-3 rounded-2xl font-black text-xs shadow-xl shadow-blue-100 hover:bg-slate-900 transition-all"
        >
          + CREATE NEW LOG
        </button>
      </div>

      {/* 3. History Table */}
      <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left border-separate border-spacing-0">
          <thead className="bg-slate-50">
            <tr className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
              <th className="p-6">Day & Date</th>
              <th className="p-6">Work Description</th>
              <th className="p-6">Verification</th>
              <th className="p-6">Mentor Comments</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {logs.map((item, idx) => (
              <tr key={idx} className="hover:bg-blue-50/30 transition-colors group">
                <td className="p-6">
                  <p className="font-black text-slate-800 group-hover:text-blue-600 transition-colors">{item.day}</p>
                  <p className="text-[10px] font-bold text-slate-400">{item.date}</p>
                </td>
                <td className="p-6 max-w-xs">
                  <p className="text-sm font-medium text-slate-600 line-clamp-2">{item.work}</p>
                  <p className="text-[9px] font-bold text-blue-500 mt-1 flex items-center gap-1">
                    <span className="animate-pulse">📍</span> {item.address}
                  </p>
                </td>
                <td className="p-6">
                  <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-tighter border ${
                    item.status === 'Verified' 
                    ? 'bg-green-50 text-green-700 border-green-100' 
                    : 'bg-yellow-50 text-yellow-700 border-yellow-100'
                  }`}>
                    {item.status}
                  </span>
                </td>
                <td className="p-6 text-xs font-bold text-slate-400 italic">
                  {item.comments}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 4. Create Log Modal (The Form) */}
      {showForm && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-[3rem] p-10 shadow-2xl relative animate-in zoom-in-95 duration-300">
            <button onClick={() => setShowForm(false)} className="absolute top-8 right-8 text-slate-300 hover:text-slate-900 font-black p-2">✕</button>
            
            <div className="mb-8">
                <h2 className="text-3xl font-black text-slate-800 italic">Submit Log</h2>
                <div className="flex items-center gap-2 mt-1">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">GPS Audit Mode Active</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-5 rounded-[1.5rem] border border-slate-100">
                  <label className="text-[9px] font-black text-slate-400 uppercase block mb-1">Target Day</label>
                  <p className="text-xl font-black text-blue-700">{log.day}</p>
                </div>
                <div className="bg-slate-50 p-5 rounded-[1.5rem] border border-slate-100">
                  <label className="text-[9px] font-black text-slate-400 uppercase block mb-1">Entry Timestamp</label>
                  <p className="text-sm font-bold text-slate-700">{log.time.split(',')[1] || "Just now"}</p>
                </div>
              </div>

              <div className="p-5 rounded-[1.5rem] bg-indigo-50 border border-indigo-100 flex items-center gap-4">
                 <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm text-2xl">📍</div>
                 <div className="overflow-hidden">
                    <p className="text-[9px] font-black text-indigo-600 uppercase mb-0.5">Verified Location Metadata</p>
                    <p className="text-xs font-bold text-slate-700 truncate">{log.address}</p>
                 </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-2">Learning Outcomes & Work Summary</label>
                <textarea 
                    required
                    className="w-full border-2 border-slate-50 p-6 rounded-[2rem] bg-slate-50 h-44 focus:border-blue-500 outline-none font-medium text-slate-700 transition-all shadow-inner resize-none"
                    placeholder="Describe your tasks and what you learned today..."
                    value={log.work}
                    onChange={(e) => setLog({...log, work: e.target.value})}
                />
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className={`w-full py-5 rounded-[2rem] font-black uppercase text-xs tracking-[0.2em] shadow-xl transition-all ${
                    isSubmitting ? 'bg-slate-400 text-white cursor-not-allowed' : 'bg-blue-600 text-white hover:bg-slate-900'
                }`}
              >
                {isSubmitting ? "ENCRYPTING & SENDING..." : "🚀 SUBMIT TO MENTOR"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default LogbookView;