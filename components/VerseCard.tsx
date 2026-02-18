
import React, { useState } from 'react';

interface VerseCardProps {
  reference: string;
  text: string;
}

const VerseCard: React.FC<VerseCardProps> = ({ reference, text }) => {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm transition-transform active:scale-[0.98]">
      <div className="flex justify-between items-start mb-3">
        <span className="text-primary font-bold text-sm tracking-wide">{reference}</span>
        <div className="flex gap-2">
          <button 
            onClick={() => setIsLiked(!isLiked)}
            className={`transition-colors ${isLiked ? 'text-red-500' : 'text-slate-400 hover:text-red-500'}`}
          >
            <span className={`material-symbols-outlined text-[20px] ${isLiked ? 'fill-1' : ''}`}>
              favorite
            </span>
          </button>
          <button className="text-slate-400 hover:text-primary transition-colors">
            <span className="material-symbols-outlined text-[20px]">share</span>
          </button>
        </div>
      </div>
      <p className="text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
        "{text}"
      </p>
    </div>
  );
};

export default VerseCard;
