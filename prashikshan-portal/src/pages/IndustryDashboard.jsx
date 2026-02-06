import React, { useState } from 'react';
import ManageHiring from './ManageHiring';
import IndustryProfile from './IndustryProfile';
import PostInternship from './PostInternship';

const IndustryDashboard = () => {
  const [activeTab, setActiveTab] = useState('hiring');
  const companyName = "ZOHO Corporation"; // Signup-la vaanguna name-ah inga display pannuvom

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-slate-900 text-white p-6 shadow-xl">
        <h2 className="text-xl font-black mb-2 italic">Prashikshan</h2>
        <p className="text-[10px] text-blue-400 font-bold mb-10 uppercase tracking-widest">{companyName}</p>
        
        <nav className="space-y-2">
          <p onClick={() => setActiveTab('hiring')} className={`p-3 rounded-lg cursor-pointer text-sm font-bold transition ${activeTab === 'hiring' ? 'bg-blue-600' : 'hover:bg-slate-800'}`}>Manage Hiring</p>
          <p onClick={() => setActiveTab('post')} className={`p-3 rounded-lg cursor-pointer text-sm font-bold transition ${activeTab === 'post' ? 'bg-blue-600' : 'hover:bg-slate-800'}`}>Post Internship</p>
          <p onClick={() => setActiveTab('profile')} className={`p-3 rounded-lg cursor-pointer text-sm font-bold transition ${activeTab === 'profile' ? 'bg-blue-600' : 'hover:bg-slate-800'}`}>Company Profile</p>
          <hr className="border-slate-700 my-4" />
          <p onClick={() => window.location.href='/'} className="p-3 text-red-400 hover:bg-red-900/20 rounded-lg cursor-pointer text-sm font-bold">Logout</p>
        </nav>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 p-10 overflow-y-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800 capitalize tracking-tight">{activeTab.replace(/([A-Z])/g, ' $1')}</h1>
        </header>

        {activeTab === 'hiring' && <ManageHiring />}
        {activeTab === 'post' && <PostInternship />}
        {activeTab === 'profile' && <IndustryProfile />}
      </div>
    </div>
  );
};

export default IndustryDashboard;