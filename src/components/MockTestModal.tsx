'use client';

import React from 'react';
import { X, Play, Clock, HelpCircle, FileCheck } from 'lucide-react';

interface MockTestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmStart: () => void;
}

export const MockTestModal: React.FC<MockTestModalProps> = ({
  isOpen,
  onClose,
  onConfirmStart,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg rounded-3xl bg-[#111111] p-6 border border-neutral-800 shadow-2xl space-y-6">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#141926] text-gray-400 hover:text-white transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Modal Header */}
        <div className="space-y-2">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/10 text-[#00E5CC] border border-[#00E5CC]/30">
            Class 12 Mock Examination
          </span>
          <h3 className="text-2xl font-extrabold text-white">Full Length Board Mock Test 01</h3>
          <p className="text-xs text-gray-400">
            Simulates actual CBSE / State Board final exam pattern with instant AI score analysis.
          </p>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-[#07090e] border border-[#161a29] text-center">
          <div>
            <Clock className="h-5 w-5 text-cyan-400 mx-auto mb-1" />
            <div className="text-sm font-bold text-white">180 Mins</div>
            <div className="text-[10px] text-gray-400">Duration</div>
          </div>
          <div>
            <HelpCircle className="h-5 w-5 text-amber-400 mx-auto mb-1" />
            <div className="text-sm font-bold text-white">70 Marks</div>
            <div className="text-[10px] text-gray-400">Total Score</div>
          </div>
          <div>
            <FileCheck className="h-5 w-5 text-emerald-400 mx-auto mb-1" />
            <div className="text-sm font-bold text-white">35 Qs</div>
            <div className="text-[10px] text-gray-400">Questions</div>
          </div>
        </div>

        {/* Instructions */}
        <div className="space-y-2 text-xs text-gray-300">
          <div className="font-bold text-white text-sm">Rules & Guidelines:</div>
          <ul className="list-disc pl-4 space-y-1 text-gray-400">
            <li>Ensure a stable internet connection before starting.</li>
            <li>Do not switch tabs during the test; test will auto-submit.</li>
            <li>Detailed solution keys & rank prediction will be available after submission.</li>
          </ul>
        </div>

        {/* Start Button */}
        <button
          onClick={() => {
            onConfirmStart();
            onClose();
          }}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00E5CC] to-blue-500 py-3.5 text-sm font-extrabold text-black shadow-[0_0_20px_rgba(0,229,204,0.4)] hover:brightness-110 transition-all cursor-pointer"
        >
          <Play className="h-4 w-4 fill-black" />
          <span>Begin Exam Now</span>
        </button>
      </div>
    </div>
  );
};
