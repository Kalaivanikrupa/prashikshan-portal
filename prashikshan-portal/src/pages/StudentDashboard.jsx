import React, { useState } from 'react';
import ProfileView from './ProfileView';
import ApplicationsView from './ApplicationsView';

const StudentDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [skills, setSkills] = useState(["React", "JavaScript"]);
  const [newSkill, setNewSkill] = useState("");
  const [isInterning, setIsInterning] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);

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
    <div className="flex min-h-screen bg-gray-100">
      <div className="w-64 bg-blue-900 text-white p-6 hidden md:block shadow-2xl">
        <h2 className="text-2xl font-bold mb-10 italic">Prashikshan</h2>
        <nav className="space-y-4 font-medium">
          {['dashboard', 'applications', 'profile'].map((tab) => (
            <p 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`p-2 rounded cursor-pointer capitalize transition-all ${activeTab === tab ? 'bg-blue-800 text-white font-bold' : 'text-gray-400 hover:text-white'}`}
            >
              {tab}
            </p>
          ))}
        </nav>
      </div>

      <div className="flex-1 p-8">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-bold text-gray-800 capitalize">{activeTab} Section</h1>
          <button className="bg-white border-2 border-red-500 text-red-500 px-6 py-2 rounded-lg font-bold hover:bg-red-500 hover:text-white transition-all shadow-md" onClick={() => window.location.href='/'}>Logout</button>
        </div>

        {activeTab === 'dashboard' && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="bg-white p-6 rounded-xl shadow-sm border-b-4 border-blue-500">
                <p className="text-gray-400 font-bold uppercase text-[10px]">Applied</p>
                <p className="text-3xl font-black text-gray-800">12</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border-b-4 border-green-500">
                <p className="text-gray-400 font-bold uppercase text-[10px]">Status</p>
                <p className="text-xl font-black text-green-600">{isInterning ? "Hired" : "Seeking"}</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border-b-4 border-yellow-500">
                <p className="text-gray-400 font-bold uppercase text-[10px]">Pending</p>
                <p className="text-3xl font-black text-gray-800">10</p>
              </div>
            </div>

            <h3 className="text-xl font-bold mb-6 text-gray-700">Available Internships</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {internships.map((job) => (
                <div 
                  key={job.id} 
                  onClick={() => !isInterning && setSelectedJob(job)}
                  className={`bg-white p-6 rounded-2xl shadow-md border group cursor-pointer transition-all ${isInterning ? 'opacity-50 grayscale' : 'hover:shadow-xl hover:border-blue-300'}`}
                >
                  <h4 className="font-bold text-xl text-blue-700 mb-1">{job.title}</h4>
                  <p className="text-gray-500 mb-4 font-medium">{job.company}</p>
                  <div className="text-xs text-gray-400 mb-4 flex justify-between">
                    <span>⏳ {job.duration}</span>
                    <span>💰 {job.stipend}</span>
                  </div>
                  <button disabled={isInterning} className={`w-full py-3 rounded-xl font-bold transition ${isInterning ? 'bg-gray-200' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
                    {isInterning ? "Locked" : "View Details"}
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Internship Detail Modal */}
        {selectedJob && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
            <div className="bg-white rounded-3xl max-w-xl w-full p-10 relative shadow-2xl animate-in slide-in-from-bottom-4 duration-300">
              <button onClick={() => setSelectedJob(null)} className="absolute top-6 right-6 text-2xl font-black text-gray-300 hover:text-black">×</button>
              <div className="mb-8">
                <p className="text-blue-600 font-black uppercase text-xs tracking-widest mb-2">{selectedJob.company}</p>
                <h2 className="text-4xl font-bold text-slate-800">{selectedJob.title}</h2>
              </div>
              <div className="space-y-6">
                <div>
                  <h5 className="font-bold text-slate-700 mb-2">Role Description</h5>
                  <p className="text-gray-600 leading-relaxed font-medium">{selectedJob.desc}</p>
                </div>
                <div className="grid grid-cols-2 gap-4 border-t border-b py-6">
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase">Duration</p>
                    <p className="text-lg font-bold text-slate-800">{selectedJob.duration}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase">Stipend</p>
                    <p className="text-lg font-bold text-green-600">{selectedJob.stipend}</p>
                  </div>
                </div>
                <button 
                  className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-blue-200 hover:bg-blue-700 transition"
                  onClick={() => { alert("Application Sent to " + selectedJob.company); setSelectedJob(null); }}
                >
                  Confirm Application
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'applications' && <ApplicationsView />}
        {activeTab === 'profile' && (
          <ProfileView 
            skills={skills} 
            newSkill={newSkill} 
            setNewSkill={setNewSkill} 
            addSkill={addSkill} 
          />
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;