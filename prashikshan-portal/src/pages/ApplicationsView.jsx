import React from 'react';

const ApplicationsView = () => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border overflow-hidden">
    <h2 className="text-xl font-bold mb-6 text-gray-800">My Application History</h2>
    <table className="w-full text-left">
      <thead className="bg-gray-50">
        <tr>
          <th className="p-4 text-xs font-bold text-gray-400 uppercase">Company</th>
          <th className="p-4 text-xs font-bold text-gray-400 uppercase">Role</th>
          <th className="p-4 text-xs font-bold text-gray-400 uppercase">Status</th>
        </tr>
      </thead>
      <tbody className="divide-y">
        <tr>
          <td className="p-4 font-bold text-gray-700">ZOHO</td>
          <td className="p-4 text-gray-600">Frontend Intern</td>
          <td className="p-4"><span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase">Approved</span></td>
        </tr>
      </tbody>
    </table>
  </div>
);

export default ApplicationsView;