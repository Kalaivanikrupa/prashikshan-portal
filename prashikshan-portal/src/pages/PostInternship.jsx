import React, { useState } from 'react';

const PostInternship = () => {
  const [jobData, setJobData] = useState({
    title: '',
    duration: '',
    stipend: '',
    description: '',
    requiredSkills: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Inga neenga backend connect pannumbodhu intha data-va save pannuvinga
    alert(`Success! Internship for "${jobData.title}" has been posted.`);
    setJobData({ title: '', duration: '', stipend: '', description: '', requiredSkills: '' });
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 max-w-2xl">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Create New Opportunity</h2>
      
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="text-xs font-bold text-slate-400 uppercase ml-1">Internship Role</label>
          <input 
            type="text" 
            placeholder="e.g. Frontend Developer" 
            className="w-full p-4 bg-slate-50 border-none rounded-2xl mt-1 focus:ring-2 focus:ring-blue-500 transition"
            value={jobData.title}
            onChange={(e) => setJobData({...jobData, title: e.target.value})}
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-slate-400 uppercase ml-1">Duration</label>
            <input 
              type="text" 
              placeholder="e.g. 3 Months" 
              className="w-full p-4 bg-slate-50 border-none rounded-2xl mt-1 focus:ring-2 focus:ring-blue-500"
              value={jobData.duration}
              onChange={(e) => setJobData({...jobData, duration: e.target.value})}
              required
            />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-400 uppercase ml-1">Stipend</label>
            <input 
              type="text" 
              placeholder="e.g. ₹15,000 / month" 
              className="w-full p-4 bg-slate-50 border-none rounded-2xl mt-1 focus:ring-2 focus:ring-blue-500"
              value={jobData.stipend}
              onChange={(e) => setJobData({...jobData, stipend: e.target.value})}
              required
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-bold text-slate-400 uppercase ml-1">Required Skills (Comma separated)</label>
          <input 
            type="text" 
            placeholder="React, Tailwind, JavaScript" 
            className="w-full p-4 bg-slate-50 border-none rounded-2xl mt-1 focus:ring-2 focus:ring-blue-500"
            value={jobData.requiredSkills}
            onChange={(e) => setJobData({...jobData, requiredSkills: e.target.value})}
            required
          />
        </div>

        <div>
          <label className="text-xs font-bold text-slate-400 uppercase ml-1">Detailed Description</label>
          <textarea 
            rows="4" 
            placeholder="Describe the role and responsibilities..." 
            className="w-full p-4 bg-slate-50 border-none rounded-2xl mt-1 focus:ring-2 focus:ring-blue-500"
            value={jobData.description}
            onChange={(e) => setJobData({...jobData, description: e.target.value})}
            required
          ></textarea>
        </div>

        <button 
          type="submit" 
          className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold text-lg hover:bg-slate-800 shadow-xl shadow-slate-200 transition-all active:scale-95"
        >
          Publish Internship
        </button>
      </form>
    </div>
  );
};

export default PostInternship;