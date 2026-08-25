'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';

export const RecentTestAttempts: React.FC<{ onActionTrigger?: (msg: string) => void }> = ({
  onActionTrigger,
}) => {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white">Recent test attempts</h2>
        <button
          onClick={() => onActionTrigger?.('Navigating to Mock Tests list...')}
          className="flex items-center gap-1.5 text-xs font-semibold text-gray-300 hover:text-[#00E5CC] transition-colors"
        >
       
        </button>
      </div>

      {/* Attempt Row Item */}
      <div className="rounded-2xl bg-[#111111] p-5 border border-neutral-800 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-neutral-700 transition-all">
        {/* Test Name & Date */}
        <div>
          <h3 className="font-bold text-white text-base">Mock Test Evaluation</h3>
          <p className="text-xs text-gray-400 mt-1">Aug 25, 2026</p>
        </div>

        {/* Stats Columns */}
        <div className="grid grid-cols-4 gap-4 md:gap-8 text-center bg-[#07090e] p-3 rounded-xl border border-[#141824]">
          <div>
            <div className="text-sm font-extrabold text-emerald-400">0/5</div>
            <div className="text-[10px] font-semibold text-gray-400 mt-0.5">correct</div>
          </div>
          <div>
            <div className="text-sm font-extrabold text-red-400">4/5</div>
            <div className="text-[10px] font-semibold text-gray-400 mt-0.5">incorrect</div>
          </div>
          <div>
            <div className="text-sm font-extrabold text-gray-300">1</div>
            <div className="text-[10px] font-semibold text-gray-400 mt-0.5">skipped</div>
          </div>
          <div>
            <div className="text-sm font-extrabold text-white">0%</div>
            <div className="text-[10px] font-semibold text-gray-400 mt-0.5">Accuracy</div>
          </div>
        </div>

        {/* Action Link */}
        <div className="flex justify-end">
          <button
            onClick={() => onActionTrigger?.('Opening Test Details...')}
            className="flex items-center gap-1.5 text-xs font-bold text-[#00E5CC] hover:underline transition-all"
          >
            <span>Test Analysis</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
