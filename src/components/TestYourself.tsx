'use client';

import React from 'react';
import { BookOpen, Ribbon, ArrowRight } from 'lucide-react';

interface TestYourselfProps {
  onSelectPractice: () => void;
  onSelectBoardExams: () => void;
}

export const TestYourself: React.FC<TestYourselfProps> = ({
  onSelectPractice,
  onSelectBoardExams,
}) => {
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-bold text-white">Test Yourself</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Card 1: Chapter Practice Test */}
        <div
          onClick={onSelectPractice}
          className="group relative overflow-hidden rounded-2xl bg-gradient-purple-card p-5 border border-[#30164e] flex items-center justify-between cursor-pointer hover:border-purple-500/50 transition-all hover:shadow-[0_0_20px_rgba(147,51,234,0.2)]"
        >
          <div className="space-y-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#26123d] text-purple-400 border border-[#3c1d5f]">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">Chapter Practice Test</h3>
              <p className="text-xs text-gray-400 mt-0.5">Practice all key topics in the chapter</p>
            </div>
          </div>

          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1e0e33] text-gray-300 group-hover:text-purple-300 group-hover:bg-[#2b1448] transition-all">
            <ArrowRight className="h-4 w-4" />
          </div>
        </div>

        {/* Card 2: Prepare for Board Exams */}
        <div
          onClick={onSelectBoardExams}
          className="group relative overflow-hidden rounded-2xl bg-gradient-blue-card p-5 border border-[#1d2c47] flex items-center justify-between cursor-pointer hover:border-cyan-500/50 transition-all hover:shadow-[0_0_20px_rgba(0,229,204,0.2)]"
        >
          <div className="space-y-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#111e36] text-cyan-400 border border-[#1e345e]">
              <Ribbon className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">Prepare for Board Exams</h3>
              <p className="text-xs text-gray-400 mt-0.5">Official Paper standard</p>
            </div>
          </div>

          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#101b30] text-gray-300 group-hover:text-cyan-300 group-hover:bg-[#182847] transition-all">
            <ArrowRight className="h-4 w-4" />
          </div>
        </div>
      </div>
    </section>
  );
};
