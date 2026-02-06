import React from 'react';

const IndustryProfile = () => (
  <div className="bg-white p-8 rounded-2xl shadow-sm border space-y-6">
    <div className="flex items-center gap-6 border-b pb-6">
      <div className="w-20 h-20 bg-slate-900 text-white flex items-center justify-center rounded-xl font-black italic">Z</div>
      <div>
        <h2 className="text-2xl font-bold text-slate-800">ZOHO Corporation</h2>
        <p className="text-slate-500 font-medium tracking-tight">Software Development • Chennai</p>
      </div>
    </div>
    <div className="grid grid-cols-2 gap-6">
      <div><label className="text-xs font-bold text-slate-400 uppercase">Website</label><p className="font-semibold text-blue-600">zoho.com/careers</p></div>
      <div><label className="text-xs font-bold text-slate-400 uppercase">Contact Email</label><p className="font-semibold text-slate-700">hr@zoho.com</p></div>
    </div>
    <div>
      <label className="text-xs font-bold text-slate-400 uppercase">About Us</label>
      <p className="text-slate-600 text-sm mt-1 leading-relaxed">Leading SaaS provider looking for energetic interns with strong logical skills.</p>
    </div>
  </div>
);

export default IndustryProfile;