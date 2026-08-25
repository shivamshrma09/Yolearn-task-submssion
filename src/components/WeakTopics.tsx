'use client';

import React, { useState } from 'react';

const subjects = ['Physics', 'Chemistry', 'English', 'Mathematics'];

export const WeakTopics: React.FC = () => {
  const [selectedSubject, setSelectedSubject] = useState('Physics');

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-bold text-white">Weak Topics</h2>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {subjects.map((sub) => (
          <button
            key={sub}
            onClick={() => setSelectedSubject(sub)}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
              selectedSubject === sub
                ? 'bg-[#00E5CC]/10 text-[#00E5CC] border border-[#00E5CC] shadow-[0_0_10px_rgba(0,229,204,0.2)]'
                : 'bg-[#111111] text-gray-300 border border-neutral-800 hover:bg-[#1a1a1a] hover:text-white'
            }`}
          >
            {sub}
          </button>
        ))}
      </div>

      {/* Empty State Box */}
      <div className="rounded-lg bg-[#111111] py-10 px-4 border border-neutral-800 flex items-center justify-center text-center">
        <p className="text-xs md:text-sm font-medium text-gray-400">No weak topics found.</p>
      </div>
    </section>
  );
};
