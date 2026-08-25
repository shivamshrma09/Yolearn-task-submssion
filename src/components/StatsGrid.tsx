'use client';

import React from 'react';
import { ChevronRight, ChevronDown } from 'lucide-react';

interface SubjectItem {
  name: string;
  progress: number;
  topics: string;
}

const subjects: SubjectItem[] = [
  { name: 'Physics', progress: 0, topics: '0/129 topics completed' },
  { name: 'Mathematics', progress: 0, topics: '0/88 topics completed' },
  { name: 'Chemistry', progress: 0, topics: '0/88 topics completed' },
  { name: 'English', progress: 0, topics: '0/45 topics completed' },
];

const accuracyData = [
  { day: 'Wed', accuracy: 0 },
  { day: 'Thu', accuracy: 0 },
  { day: 'Fri', accuracy: 0 },
  { day: 'Sat', accuracy: 0 },
  { day: 'Sun', accuracy: 0 },
  { day: 'Mon', accuracy: 0 },
  { day: 'Tue', accuracy: 20 },
];

export const StatsGrid: React.FC<{ onActionTrigger?: (msg: string) => void }> = ({
  onActionTrigger,
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      {/* 1. Subject Wise Progress */}
      <div className="rounded-2xl bg-[#111111] p-5 border border-[#191c28] flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-white text-base">Subject wise progress</h3>
            <span className="text-xs font-semibold text-gray-400">4 subjects</span>
          </div>

          <div className="space-y-3.5">
            {subjects.map((sub) => (
              <div
                key={sub.name}
                onClick={() => onActionTrigger?.(`Selected subject: ${sub.name}`)}
                className="flex items-center justify-between p-2.5 rounded-xl hover:bg-[#131724] transition-all cursor-pointer group border border-transparent hover:border-[#1e2538]"
              >
                <div className="flex items-center gap-3">
                  {/* Progress Circle Pill */}
                  <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#141824] border border-[#232b40] text-[10px] font-bold text-cyan-400">
                    {sub.progress}%
                  </div>
                  <div>
                    <div className="font-bold text-white text-sm group-hover:text-[#00E5CC] transition-colors">
                      {sub.name}
                    </div>
                    <div className="text-[11px] font-medium text-gray-400">{sub.topics}</div>
                  </div>
                </div>

                <ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-white transition-colors" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Accuracy Trend Widget */}
      <div className="rounded-2xl bg-[#111111] p-5 border border-[#191c28] flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-bold text-white text-base">Accuracy trend</h3>
            <button className="flex items-center gap-1 text-xs font-semibold text-gray-400 bg-[#121622] px-2.5 py-1 rounded-lg border border-[#1e2538]">
              <span>This Week</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="text-3xl font-extrabold text-emerald-400 my-2">20%</div>

          {/* Simple Vector Trend Chart */}
          <div className="mt-4 pt-2">
            <div className="flex items-end justify-between h-32 px-2 relative border-b border-[#1b2234]">
              {/* Horizontal Grid lines */}
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20 text-[9px] text-gray-500">
                <div className="border-b border-gray-600 pb-1">100</div>
                <div className="border-b border-gray-600 pb-1">75</div>
                <div className="border-b border-gray-600 pb-1">50</div>
                <div className="border-b border-gray-600 pb-1">25</div>
                <div>0</div>
              </div>

              {/* Trend SVG Path */}
              <svg className="absolute inset-0 h-full w-full overflow-visible pointer-events-none" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00E5CC" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#00E5CC" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                <path
                  d="M 10 120 L 60 120 L 110 120 L 160 120 L 210 120 L 250 120 L 300 95"
                  fill="none"
                  stroke="#00E5CC"
                  strokeWidth="3"
                />
                <path
                  d="M 10 120 L 60 120 L 110 120 L 160 120 L 210 120 L 250 120 L 300 95 L 300 120 L 10 120 Z"
                  fill="url(#chartGlow)"
                />
              </svg>

              {accuracyData.map((d) => (
                <div key={d.day} className="flex flex-col items-center z-10">
                  <div className="text-[10px] text-gray-400 mt-2 font-medium">{d.day}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
