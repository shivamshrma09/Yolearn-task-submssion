'use client';

import React, { useState, useEffect } from 'react';
import { Trophy, ChevronDown } from 'lucide-react';
import { SlBadge } from 'react-icons/sl';

interface LeaderboardUser {
  rank: number;
  name: string;
  percentage: string;
  image: string;
  prizeImg?: string;
  isCurrentUser?: boolean;
}

const leaderboardUsers: LeaderboardUser[] = [
  {
    rank: 1,
    name: 'Aman Kumar',
    percentage: '11%',
    image: 'https://ik.imagekit.io/65r8trhr8/images%20(2).jpg',
    prizeImg: 'https://d2oabq1ekzunwh.cloudfront.net/learning-board/1st-prize.png',
  },
  {
    rank: 2,
    name: 'Loki',
    percentage: '9%',
    image: 'https://ik.imagekit.io/65r8trhr8/images.jpg',
    prizeImg: 'https://d2oabq1ekzunwh.cloudfront.net/learning-board/2nd-place.png',
  },
  {
    rank: 3,
    name: 'Rohit Bisht',
    percentage: '6%',
    image: 'https://ik.imagekit.io/65r8trhr8/images%20(1).jpg',
    prizeImg: 'https://d2oabq1ekzunwh.cloudfront.net/learning-board/3rd-place.png',
  },
  {
    rank: 10,
    name: 'You',
    percentage: '38%',
    image: 'https://ik.imagekit.io/65r8trhr8/Tutor_Noor_Walia_Grade_9-12.webp',
    isCurrentUser: true,
  },
];

export const ProgressSidebar: React.FC = () => {
  const [isLeaderboardOpen, setIsLeaderboardOpen] = useState(false);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('.leaderboard-dropdown')) {
        setIsLeaderboardOpen(false);
      }
    };
    if (isLeaderboardOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isLeaderboardOpen]);

  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const progress = 38;
  const dashOffset = circumference - (progress / 100) * circumference;

  return (
    <aside className="hidden lg:block fixed top-12 right-0 z-40 h-[calc(100vh-3rem)] w-80 overflow-y-auto space-y-4 p-4 bg-black border-l border-neutral-500/20 no-scrollbar">
      {/* 1. Class Progress Card with Circle */}
      <div className="rounded-md bg-black border border-neutral-500/20 p-4 space-y-3 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-white">Class 12</span>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-400 border border-neutral-500/20 px-2 py-1 rounded-md">133/350 Topics</span>
          </div>
        </div>

        <div className="flex items-center justify-center py-2">
          <div className="relative">
            <svg className="h-28 w-28 -rotate-90" viewBox="0 0 80 80">
              <circle
                cx="40"
                cy="40"
                r={radius}
                fill="none"
                stroke="#262626"
                strokeWidth="6"
              />
              <circle
                cx="40"
                cy="40"
                r={radius}
                fill="none"
                stroke="url(#progressGradient)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                className="transition-all duration-500"
              />
              <defs>
                <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#269485" />
                  <stop offset="100%" stopColor="#10b981" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold text-white">38%</span>
            </div>
          </div>
        </div>

        
      </div>

      {/* 2. Live Leaderboard */}
      <div className="rounded-md bg-black border border-neutral-500/20 p-4 space-y-3.5 shadow-sm">
        <div className="leaderboard-dropdown relative">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Trophy className="h-4 w-4 text-[#269485]" />
              <span className="text-sm font-semibold text-white">Leaderboard</span>
            </div>
            <button
              onClick={() => setIsLeaderboardOpen(!isLeaderboardOpen)}
              className="flex items-center gap-0.5 text-xs font-medium text-[#269485] hover:text-[#32b2a0] transition-colors"
            >
              
              <ChevronDown className={`h-5 w-5 transition-transform ${isLeaderboardOpen ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {isLeaderboardOpen && (
            <div className="mt-3 space-y-2.5">
              {leaderboardUsers.map((user) => (
                <div
                  key={user.rank}
                  className={`flex items-center gap-3 p-1.5 rounded-lg transition-colors ${
                    user.isCurrentUser ? 'bg-[#269485]/10' : 'hover:bg-neutral-900'
                  }`}
                >
                  <span className="w-5 flex items-center justify-center">
                    {user.prizeImg ? (
                      <img src={user.prizeImg} alt={`rank ${user.rank}`} className="h-5 w-5 object-contain" />
                    ) : (
                      <span className="text-xs font-semibold text-gray-400">{user.rank}</span>
                    )}
                  </span>
                  <div className="relative flex h-7 w-7 items-center justify-center rounded-full overflow-hidden border border-neutral-500/20">
                    <img src={user.image} alt={user.name} className="h-full w-full object-cover" />
                    <div className="absolute -top-0.5 -right-0.5">
                      <SlBadge className="h-3 w-3 text-[#269485]" />
                    </div>
                  </div>
                  <p className={`flex-1 text-xs font-medium truncate ${user.isCurrentUser ? 'text-[#269485] font-bold' : 'text-gray-200'}`}>
                    {user.name}
                  </p>
                  <span className={`text-xs font-bold ${user.isCurrentUser ? 'text-white' : 'text-gray-300'}`}>{user.percentage}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Always show top 3 + current user when collapsed */}
        {!isLeaderboardOpen && (
          <div className="space-y-2.5">
            {leaderboardUsers.slice(0, 3).map((user) => (
              <div key={user.rank} className="flex items-center gap-3 p-1.5 rounded-lg hover:bg-neutral-900 transition-colors">
                <span className="w-5 flex items-center justify-center">
                  <img src={user.prizeImg} alt={`rank ${user.rank}`} className="h-5 w-5 object-contain" />
                </span>
                <div className="relative flex h-7 w-7 items-center justify-center rounded-full overflow-hidden border border-neutral-500/20">
                  <img src={user.image} alt={user.name} className="h-full w-full object-cover" />
                  <div className="absolute -top-0.5 -right-0.5">
                    <SlBadge className="h-3 w-3 text-[#269485]" />
                  </div>
                </div>
                <p className="flex-1 text-xs font-medium text-gray-200 truncate">{user.name}</p>
                <span className="text-xs font-bold text-gray-300">{user.percentage}</span>
              </div>
            ))}

            {/* Current User Rank */}
            <div className="flex items-center gap-3 pt-2 mt-1 border-t border-neutral-500/20">
              <span className="text-xs font-semibold text-gray-400 w-5 text-center">10</span>
              <div className="relative flex h-7 w-7 items-center justify-center rounded-full overflow-hidden border border-neutral-500/20">
                <img src={leaderboardUsers[3].image} alt="You" className="h-full w-full object-cover" />
                <div className="absolute -top-0.5 -right-0.5">
                  <SlBadge className="h-3 w-3 text-[#269485]" />
                </div>
              </div>
              <p className="flex-1 text-xs font-bold text-[#269485]">You</p>
              <span className="text-xs font-bold text-white">38%</span>
            </div>
          </div>
        )}
      </div>

      {/* 4. Practice Quick Actions - Buttons */}
      <div className="space-y-2.5">
        <button className="w-full rounded-md bg-neutral-900 border border-neutral-500/20 text-white text-left p-3 hover:bg-neutral-800 hover:border-neutral-400/50 transition-all shadow-[0_0_12px_rgba(38,148,133,0.08)]">
          <span className="block text-xs font-semibold mb-1">Chapter Practice Test</span>
          <p className="text-[10px] text-gray-400 mb-2">Practice all key topics in the chapter and see where you stand</p>
          <div className="flex flex-wrap gap-1.5">
            <span className="text-[9px] font-semibold bg-neutral-800 text-gray-300 px-2 py-0.5 rounded border border-neutral-500/20">Chapter Wise Tests</span>
            <span className="text-[9px] font-semibold bg-neutral-800 text-gray-300 px-2 py-0.5 rounded border border-neutral-500/20">Key Topics</span>
            <span className="text-[9px] font-semibold bg-neutral-800 text-gray-300 px-2 py-0.5 rounded border border-neutral-500/20">Track Progress</span>
          </div>
        </button>

        <button className="w-full rounded-md bg-neutral-900 border border-neutral-500/20 text-white font-semibold text-xs py-3 px-4 hover:bg-neutral-800 hover:border-neutral-400/50 transition-all shadow-[0_0_12px_rgba(38,148,133,0.08)] text-center">
          <span className="block">Board Exam Mock Test</span>
        </button>
      </div>
    </aside>
  );
};
