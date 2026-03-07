import React from 'react';

const StatsCard = ({ title, count, subtitle, isActive, onClick, activeBg, activeBorder, activeText }) => {
  return (
    <div 
      onClick={onClick} 
      className={`p-8 rounded-[2.5rem] border-2 cursor-pointer transition-all shadow-sm ${
        isActive 
          ? `${activeBg} ${activeBorder} text-white scale-[1.02]` 
          : 'bg-white border-transparent hover:border-slate-200'
      }`}
    >
      <p className={`text-[10px] font-black uppercase tracking-widest ${isActive ? activeText : 'text-slate-400'}`}>
        {title}
      </p>
      <p className="text-4xl font-black mt-2">{count}</p>
      <p className="text-[10px] mt-4 font-bold opacity-60 italic">{subtitle}</p>
    </div>
  );
};

export default StatsCard;