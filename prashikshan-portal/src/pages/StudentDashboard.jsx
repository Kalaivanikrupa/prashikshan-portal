import React, { useState } from 'react';
import ProfileView from './ProfileView';
import ApplicationsView from './ApplicationsView';
import LogbookView from './LogbookView'; 

const StudentDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [skills, setSkills] = useState(["React", "JavaScript"]);
  const [newSkill, setNewSkill] = useState("");
  
  const [isInterning, setIsInterning] = useState(true); 
  const [selectedJob, setSelectedJob] = useState(null);

  // Added this state to show the alert banner if faculty sends a reminder
  const [hasAlert, setHasAlert] = useState(true); 

  const internships = [
    { id: 1, title: "Frontend Intern", company: "ZOHO", duration: "3 Months", stipend: "₹15k", desc: "Work on Zoho's core UI components using React and Tailwind CSS." },
    { id: 2, title: "Data Analyst", company: "TCS", duration: "6 Months", stipend: "₹20k", desc: "Analyze enterprise data sets and create visualization dashboards." },
    { id: 3, title: "UI Designer", company: "Freshworks", duration: "2 Months", stipend: "₹12k", desc: "Design intuitive user flows and prototypes for SaaS products." },
  ];

  const addSkill = () => {
    if (newSkill && !skills.includes(newSkill)) {
      setSkills([...skills, newSkill]);
      setNewSkill("");
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100 font-sans">
      <div className="w-64 bg-blue-900 text-white p-6 hidden md:block shadow-2xl">
        <h2 className="text-2xl font-black mb-10 italic tracking-tighter">Prashikshan</h2>
        <nav className="space-y-2 font-medium">
          {['dashboard', 'applications', 'profile'].map((tab) => (
            <p 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`p-3 rounded-xl cursor-pointer capitalize transition-all ${activeTab === tab ? 'bg-blue-600 text-white shadow-lg' : 'text-blue-300 hover:bg-blue-800'}`}
            >
              {tab === 'dashboard' ? '🏠 ' : tab === 'applications' ? '📩 ' : '👤 '}{tab}
            </p>
          ))}
          
          <div 
            onClick={() => isInterning ? setActiveTab('logbook') : alert("Unlock after Internship Approval")}
            className={`p-3 rounded-xl cursor-pointer transition-all flex items-center justify-between ${
              !isInterning ? 'opacity-40 cursor-not-allowed' : 
              activeTab === 'logbook' ? 'bg-green-600 text-white shadow-lg' : 'text-blue-300 hover:bg-blue-800'
            }`}
          >
            <span>📋 Logbook</span>
            {!isInterning && <span className="text-[10px]">🔒</span>}
          </div>
        </nav>
      </div>

      <div className="flex-1 p-8">
        {/* --- ADDED ALERT BANNER HERE --- */}
        {hasAlert && isInterning && (
          <div className="mb-6 bg-red-600 text-white p-4 rounded-2xl flex justify-between items-center animate-pulse shadow-lg border-l-8 border-red-800">
            <div className="flex items-center gap-3">
              <span className="text-xl">⚠️</span>
              <p className="font-bold text-sm uppercase tracking-tight">Logbook missing! Update your work entries immediately.</p>
            </div>
            <button 
              onClick={() => {setActiveTab('logbook'); setHasAlert(false);}} 
              className="bg-white text-red-600 px-4 py-1 rounded-lg font-black text-[10px] uppercase shadow-md"
            >
              Update Now
            </button>
          </div>
        )}

        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-black text-gray-800 capitalize tracking-tight">{activeTab}</h1>
          <button className="bg-white border-2 border-red-500 text-red-500 px-6 py-2 rounded-xl font-bold hover:bg-red-500 hover:text-white transition-all" onClick={() => window.location.href='/'}>Logout</button>
        </div>

        {activeTab === 'dashboard' && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="bg-white p-6 rounded-2xl shadow-sm border-b-8 border-blue-500">
                <p className="text-gray-400 font-bold uppercase text-[10px]">Applied</p>
                <p className="text-3xl font-black text-gray-800">12</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border-b-8 border-green-500">
                <p className="text-gray-400 font-bold uppercase text-[10px]">Current Status</p>
                <p className={`text-xl font-black ${isInterning ? "text-green-600" : "text-yellow-600"}`}>
                   {isInterning ? "✓ Hired (ZOHO)" : "Seeking Internship"}
                </p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border-b-8 border-yellow-500">
                <p className="text-gray-400 font-bold uppercase text-[10px]">Logbook Entries</p>
                <p className="text-3xl font-black text-gray-800">{isInterning ? "05/45" : "--"}</p>
              </div>
            </div>

            <h3 className="text-xl font-bold mb-6 text-gray-700">Available Internships</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {internships.map((job) => (
                <div 
                  key={job.id} 
                  onClick={() => !isInterning && setSelectedJob(job)}
                  className={`bg-white p-6 rounded-3xl shadow-md border-2 transition-all ${isInterning ? 'opacity-50 grayscale border-transparent' : 'hover:shadow-2xl hover:border-blue-400 cursor-pointer'}`}
                >
                  <h4 className="font-bold text-xl text-blue-700 mb-1">{job.title}</h4>
                  <p className="text-gray-500 mb-4 font-medium">{job.company}</p>
                  <div className="text-[10px] text-gray-400 mb-4 flex justify-between font-bold uppercase">
                    <span>⏳ {job.duration}</span>
                    <span>💰 {job.stipend}</span>
                  </div>
                  <button disabled={isInterning} className={`w-full py-3 rounded-2xl font-bold transition ${isInterning ? 'bg-gray-100 text-gray-400' : 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-100'}`}>
                    {isInterning ? "Locked (Hired)" : "View Details"}
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === 'applications' && <ApplicationsView />}
        {activeTab === 'profile' && (
          <ProfileView 
            skills={skills} 
            setSkills={setSkills}
            newSkill={newSkill} 
            setNewSkill={setNewSkill} 
            addSkill={addSkill} 
          />
        )}
        {activeTab === 'logbook' && <LogbookView />}
      </div>
    </div>
  );
};

export default StudentDashboard;