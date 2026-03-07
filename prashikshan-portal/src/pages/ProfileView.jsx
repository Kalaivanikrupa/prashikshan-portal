import React, { useState, useEffect } from 'react';

const ProfileView = ({ skills, setSkills }) => {
  const [showBuildModal, setShowBuildModal] = useState(false);
  const [showToast, setShowToast] = useState(false);
  
  const [profileData, setProfileData] = useState({
    description: "Frontend Developer | Passionate about UI/UX and NEP 2020 Educational Systems.",
    mentorName: "Dr. Arul Selvan",
    github: "https://github.com/kalaivani",
    codingLinks: [{ name: "LeetCode", link: "https://leetcode.com/u/kalai" }],
    projects: [{ title: "Prashikshan Hub", desc: "Internship portal with GPS audit." }]
  });

  // Modal temporary states
  const [tempData, setTempData] = useState({ ...profileData });
  const [tempSkills, setTempSkills] = useState([...skills]);

  // Sync temp state whenever modal opens
  const openModal = () => {
    setTempData({ ...profileData });
    setTempSkills([...skills]);
    setShowBuildModal(true);
  };

  // Finalize & Save
  const handleSave = () => {
    // 1. Update the local profile data
    setProfileData({ ...tempData });
    
    // 2. Update the technical skills in parent state (Added a safety check)
    if (typeof setSkills === 'function') {
      setSkills([...tempSkills]); 
    } else {
      console.error("Error: setSkills prop is missing!");
    }
    
    // 3. UI Actions
    setShowBuildModal(false); // Close Modal
    
    // 4. Show success toast
    setTimeout(() => {
        setShowToast(true);
    }, 100);
  };

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => setShowToast(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-20 relative">
      
      {/* SUCCESS TOAST */}
      {showToast && (
        <div className="fixed top-10 left-1/2 -translate-x-1/2 z-[300] animate-in slide-in-from-top duration-300">
          <div className="bg-slate-900 text-white px-8 py-4 rounded-2xl shadow-2xl border border-blue-500/30 flex items-center gap-3">
            <span className="text-green-400 font-bold text-xl">✓</span>
            <p className="text-[10px] font-black uppercase tracking-widest">Portfolio Finalized Successfully!</p>
          </div>
        </div>
      )}

      {/* 1. Header Section */}
      <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-gray-100 flex justify-between items-start">
        <div className="flex gap-8">
          <div className="w-24 h-24 bg-blue-600 rounded-[2rem] flex items-center justify-center text-white text-4xl font-black shadow-2xl shadow-blue-200">KS</div>
          <div>
            <h2 className="text-4xl font-black text-slate-800 italic">Kalaivani S</h2>
            <p className="text-sm font-bold text-slate-500 mt-2 max-w-xl leading-relaxed">{profileData.description}</p>
            <div className="mt-4 px-4 py-2 bg-slate-50 inline-block rounded-xl border border-slate-100 text-[10px] font-black text-slate-500 uppercase">Mentor: {profileData.mentorName}</div>
          </div>
        </div>
        <button 
          onClick={openModal}
          className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-black text-xs hover:bg-blue-600 transition-all shadow-xl shadow-slate-200"
        >
          🛠 BUILD PORTFOLIO
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-4 space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
            <h3 className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-6">Digital Footprint</h3>
            <div className="space-y-3">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <label className="text-[9px] font-black text-slate-400 uppercase block mb-1">GitHub</label>
                <a href={profileData.github} target="_blank" rel="noreferrer" className="text-xs font-bold text-slate-800 truncate block">{profileData.github}</a>
              </div>
              {profileData.codingLinks.map((cl, i) => (
                <div key={i} className="p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100">
                  <label className="text-[9px] font-black text-indigo-400 uppercase block mb-1">{cl.name}</label>
                  <a href={cl.link} target="_blank" rel="noreferrer" className="text-xs font-bold text-indigo-700 truncate block">{cl.link}</a>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="md:col-span-8 space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
            <h3 className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-6">Technical Skills</h3>
            <div className="flex flex-wrap gap-2">
              {skills.map(s => (
                <span key={s} className="bg-slate-900 text-white px-5 py-2 rounded-xl text-[10px] font-black uppercase">{s}</span>
              ))}
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
            <h3 className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-6">Featured Projects</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {profileData.projects.map((p, i) => (
                <div key={i} className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                  <p className="font-black text-slate-800 text-sm uppercase mb-2">{p.title}</p>
                  <p className="text-[10px] font-bold text-slate-400 leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* --- BUILD MODAL --- */}
      {showBuildModal && (
        <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-xl z-[100] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-5xl rounded-[4rem] p-12 shadow-2xl relative animate-in zoom-in-95 duration-300 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-3xl font-black italic text-slate-800">Portfolio Builder</h2>
              <button onClick={() => setShowBuildModal(false)} className="text-xs font-black bg-slate-100 px-6 py-2 rounded-full hover:bg-red-50 hover:text-red-500">CLOSE ✕</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase ml-2">Bio / Description</label>
                  <textarea className="w-full bg-slate-50 p-5 rounded-[2rem] outline-none text-sm font-medium h-24 border border-slate-100 focus:border-blue-400 transition-all" value={tempData.description} onChange={(e)=>setTempData({...tempData, description: e.target.value})} />
                </div>
                
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-blue-600 uppercase ml-2">GitHub Profile URL</label>
                  <input className="w-full bg-blue-50/50 p-5 rounded-2xl outline-none text-sm font-bold border border-blue-100" value={tempData.github} onChange={(e)=>setTempData({...tempData, github: e.target.value})} />
                </div>

                <div className="p-6 bg-slate-50 rounded-[2.5rem] border border-slate-200 space-y-4">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Add Platforms</label>
                  <div className="flex gap-2">
                    <input id="pName" placeholder="Name" className="w-1/3 bg-white p-4 rounded-xl outline-none text-xs font-bold" />
                    <input id="pLink" placeholder="URL" className="flex-1 bg-white p-4 rounded-xl outline-none text-xs font-bold" />
                    <button onClick={() => {
                      const n = document.getElementById('pName');
                      const l = document.getElementById('pLink');
                      if(n.value && l.value) { 
                        setTempData({...tempData, codingLinks: [...tempData.codingLinks, {name: n.value, link: l.value}]});
                        n.value = ''; l.value = '';
                      }
                    }} className="bg-indigo-600 text-white px-5 rounded-xl font-black text-[10px]">ADD</button>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {tempData.codingLinks.map((cl, i) => (
                      <div key={i} className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border border-slate-200 text-[10px] font-bold shadow-sm">
                        {cl.name} <button onClick={() => setTempData({...tempData, codingLinks: tempData.codingLinks.filter((_, idx)=>idx!==i)})} className="text-red-500 font-bold">✕</button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="p-6 bg-slate-50 rounded-[2.5rem] border border-slate-200 space-y-4">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Technical Skills</label>
                  <div className="flex gap-2">
                    <input id="sInput" placeholder="Add Skill (e.g. Java)" className="flex-1 bg-white p-4 rounded-xl outline-none text-xs font-bold" />
                    <button onClick={() => {
                      const s = document.getElementById('sInput');
                      if(s.value && !tempSkills.includes(s.value)) {
                        setTempSkills([...tempSkills, s.value]);
                        s.value = ''; 
                      }
                    }} className="bg-blue-600 text-white px-6 rounded-xl font-black text-[10px]">ADD</button>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {tempSkills.map((s, i) => (
                      <div key={i} className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border border-slate-200 text-[10px] font-bold shadow-sm">
                        {s} <button onClick={() => setTempSkills(tempSkills.filter(item => item !== s))} className="text-red-500 font-bold">✕</button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-6 bg-slate-50 rounded-[2.5rem] border border-slate-200 space-y-4">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Project Factory</label>
                   <input id="projT" placeholder="Title" className="w-full bg-white p-4 rounded-2xl outline-none text-xs font-black uppercase shadow-sm" />
                   <textarea id="projD" placeholder="Summary..." className="w-full bg-white p-4 rounded-2xl outline-none text-xs font-medium h-20 resize-none shadow-sm" />
                   <button onClick={() => {
                     const t = document.getElementById('projT');
                     const d = document.getElementById('projD');
                     if(t.value && d.value) { 
                        setTempData({...tempData, projects: [...tempData.projects, {title: t.value, desc: d.value}]});
                        t.value = ''; d.value = '';
                     }
                   }} className="w-full py-4 bg-slate-800 text-white rounded-2xl font-black text-[10px] uppercase shadow-lg">Add Project</button>
                   <div className="flex flex-wrap gap-2 pt-2">
                      {tempData.projects.map((p, i) => (
                        <div key={i} className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border border-slate-200 text-[10px] font-bold shadow-sm">
                           {p.title} <button onClick={() => setTempData({...tempData, projects: tempData.projects.filter((_, idx)=>idx!==i)})} className="text-red-500 font-bold">✕</button>
                        </div>
                      ))}
                   </div>
                </div>
              </div>
            </div>

            <button onClick={handleSave} className="w-full mt-10 py-7 bg-blue-600 text-white rounded-[2.5rem] font-black uppercase text-xs tracking-[0.4em] shadow-2xl hover:bg-slate-900 transition-all border-b-4 border-blue-800 active:border-b-0 active:translate-y-1">
              FINALIZE PORTFOLIO
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileView;