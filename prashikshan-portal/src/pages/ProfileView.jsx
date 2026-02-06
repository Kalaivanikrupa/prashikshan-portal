import React from 'react';

const ProfileView = ({ skills, newSkill, setNewSkill, addSkill }) => (
  <div className="bg-white p-8 rounded-2xl shadow-sm border space-y-8">
    <h2 className="text-2xl font-bold text-gray-800 border-b pb-4">Professional Profile</h2>
    <div className="grid grid-cols-2 gap-6">
      <div><label className="text-sm text-gray-400 font-bold uppercase">Name</label><p className="text-lg font-medium">Kalaivani S</p></div>
      <div><label className="text-sm text-gray-400 font-bold uppercase">College ID</label><p className="text-lg font-medium">21CS045</p></div>
    </div>
    
    <div>
      <h3 className="font-bold mb-4 text-gray-700">Technical Skills</h3>
      <div className="flex gap-4 mb-4">
        <input 
          type="text" value={newSkill} onChange={(e) => setNewSkill(e.target.value)}
          className="flex-1 border p-3 rounded-xl bg-gray-50 focus:outline-blue-500" placeholder="e.g. Java, AWS"
        />
        <button onClick={addSkill} className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition">Add</button>
      </div>
      <div className="flex flex-wrap gap-2">
        {skills.map(s => <span key={s} className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-xs font-bold border border-blue-200">{s}</span>)}
      </div>
    </div>
  </div>
);

export default ProfileView;