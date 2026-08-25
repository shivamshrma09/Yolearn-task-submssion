'use client';

import React, { useState } from 'react';
import {
  Home,
  Target,
  Heart,
  Sparkles,
  Bot,
  CheckCircle2,
  Crown,
  Wrench,
  History,
  HelpCircle,
  Bug,
  Calendar,
  BookOpen,
  ClipboardList,
  RotateCcw,
  BarChart3,
  Plus,
  ChevronDown,
  ChevronRight,
  Smartphone,
  Apple,
  QrCode,
  Send,
  Coins,
  ChevronUp,
  Check,
} from 'lucide-react';
import { BsAndroid2 } from "react-icons/bs";
import { FaAppStoreIos } from "react-icons/fa6";
import { LiaExternalLinkAltSolid } from "react-icons/lia";
import { PiCoinsLight } from "react-icons/pi";
import { GoGoal } from "react-icons/go";


interface SidebarProps {
  isOpen: boolean;
  onOpenTokensModal: () => void;
}

const availableGoals = [
  'Class 12',
  'Class 11',
  'Class 10',
  'JEE Main & Advanced',
  'NEET UG',
  'CUET 2026',
];

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onOpenTokensModal }) => {
  const [selectedGoal, setSelectedGoal] = useState('Class 12');
  const [goalsOpen, setGoalsOpen] = useState(true);
  const [isGoalDropdownOpen, setIsGoalDropdownOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Home');
  const [appOs, setAppOs] = useState<'android' | 'ios'>('android');
  const [customGoalsList, setCustomGoalsList] = useState<string[]>(availableGoals);
  const [isAddingNewGoal, setIsAddingNewGoal] = useState(false);
  const [newGoalInput, setNewGoalInput] = useState('');

  const handleAddNewGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (newGoalInput.trim()) {
      const formatted = newGoalInput.trim();
      if (!customGoalsList.includes(formatted)) {
        setCustomGoalsList((prev) => [...prev, formatted]);
      }
      setSelectedGoal(formatted);
      setNewGoalInput('');
      setIsAddingNewGoal(false);
      setIsGoalDropdownOpen(false);
    }
  };

  return (
    <aside
      className={`fixed top-0 left-0 z-40 h-screen transition-all duration-300 ease-in-out bg-black border-r border-white/10 flex flex-col justify-between ${
        isOpen ? 'w-64' : 'w-14'
      }`}
    >
      {/* Scrollable upper content */}
      <div className="flex-1 overflow-y-auto px-2 py-3 space-y-4 no-scrollbar">
        {/* Brand / Logo Header */}
        <div className="flex items-center justify-center py-1 px-1">
          {isOpen ? (
            <div className="flex items-center gap-2 px-1 w-full">
              <img
                src="https://ik.imagekit.io/65r8trhr8/yolearn-logoo%20(2).avif"
                alt="YoLearn Logo"
                className="h-13 w-full object-contain"
              />
            </div>
          ) : (
            <div className="flex h-9 w-9 items-center justify-center transition-transform hover:scale-110">
              <img
                src="https://ik.imagekit.io/65r8trhr8/Screenshot%202026-08-25%20102147.png"
                alt="Logo"
                className="h-7 w-7 object-contain"
              />
            </div>
          )}
        </div>

        {/* Home Button */}
        <div className="flex justify-center">
          {isOpen ? (
            <button
              onClick={() => setActiveTab('Home')}
              className="flex w-full items-center gap-3 rounded-md bg-[#269485] px-3.5 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110"
            >
              <Home className="h-4.5 w-4.5 text-white" />
              <span className="text-white font-semibold">Home</span>
            </button>
          ) : (
            <button
              onClick={() => setActiveTab('Home')}
              className="flex h-9 w-9 items-center justify-center rounded-md bg-[#269485] text-white hover:scale-105"
              title="Home"
            >
              <Home className="h-5 w-5 text-white stroke-[2.2]" />
            </button>
          )}
        </div>

        {/* Expanded Navigation Links */}
        {isOpen ? (
          <div className="space-y-4 text-white text-sm px-0.5">
            {/* MY GOALS Section with Selectable Dropdown */}
            <div className="space-y-2 relative">
              <div className="flex items-center justify-between px-1">
                <span className="text-[13px] font-semibold text-white">
                  My Goals
                </span>
                <span
                  className="text-[10px] text-white font-semibold cursor-pointer hover:underline"
                  onClick={() => setIsGoalDropdownOpen(!isGoalDropdownOpen)}
                >
                  {isGoalDropdownOpen ? 'Close' : 'Switch'}
                </span>
              </div>

              {/* Selected Goal Pill / Selector (Using #269485 background) */}
              <div className="relative">
                <button
                  onClick={() => setIsGoalDropdownOpen(!isGoalDropdownOpen)}
                  className="flex w-full items-center justify-between rounded-md bg-[#269485] px-3.5 py-2 font-semibold text-white transition-all hover:brightness-110"
                >
                  <div className="flex items-center gap-2 truncate">
                    <GoGoal className="h-4 w-4 text-white" />
                    <span className="truncate">{selectedGoal}</span>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 text-white ${
                      isGoalDropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {/* Dropdown Menu Popup */}
                {isGoalDropdownOpen && (
                  <div className="absolute top-full left-0 right-0 z-50 mt-1 rounded-md bg-black p-1.5 shadow-2xl space-y-1 backdrop-blur-lg animate-in fade-in duration-150">
                    <div className="text-[10px] font-semibold text-white px-2 py-1 uppercase tracking-wider">
                      Select Target Goal:
                    </div>

                    <div className="max-h-48 overflow-y-auto space-y-0.5 custom-scrollbar">
                      {customGoalsList.map((goal) => (
                        <button
                          key={goal}
                          onClick={() => {
                            setSelectedGoal(goal);
                            setIsGoalDropdownOpen(false);
                          }}
                          className={`flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-xs font-semibold transition-all ${
                            selectedGoal === goal
                              ? 'bg-[#269485]/30 text-[#269485] font-semibold'
                              : 'text-white hover:bg-white/5'
                          }`}
                        >
                          <span className="truncate">{goal}</span>
                          {selectedGoal === goal && <Check className="h-3.5 w-3.5 text-[#269485]" />}
                        </button>
                      ))}
                    </div>

                    {/* Quick Add Goal Input inside Dropdown */}
                    {isAddingNewGoal ? (
                      <form onSubmit={handleAddNewGoal} className="pt-1 space-y-1">
                        <input
                          type="text"
                          value={newGoalInput}
                          onChange={(e) => setNewGoalInput(e.target.value)}
                          placeholder="e.g. CA Foundation..."
                          autoFocus
                          className="w-full rounded-md bg-black px-2.5 py-1.5 text-xs text-white outline-none border border-white/10"
                        />
                        <div className="flex gap-1">
                          <button
                            type="submit"
                            className="flex-1 rounded-md bg-[#269485] py-1 text-[11px] font-semibold text-white"
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            onClick={() => setIsAddingNewGoal(false)}
                            className="rounded-md bg-black px-2 py-1 text-[11px] text-white border border-white/10"
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    ) : (
                      <button
                        onClick={() => setIsAddingNewGoal(true)}
                        className="flex w-full items-center justify-center gap-1.5 rounded-md py-1.5 text-[11px] font-semibold text-white bg-black hover:bg-white/5 transition-colors border border-white/10"
                      >
                        <Plus className="h-3.5 w-3.5 text-white" />
                        <span>Add Custom Goal</span>
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* Goal Sub-items Tree */}
              <div className="pt-1">
                <button
                  onClick={() => setGoalsOpen(!goalsOpen)}
                  className="flex items-center justify-between w-full text-xs font-semibold text-white px-1 py-1"
                >
                  <span>Syllabus Modules</span>
                  {goalsOpen ? <ChevronUp className="h-3.5 w-3.5 text-white" /> : <ChevronDown className="h-3.5 w-3.5 text-white" />}
                </button>

                {goalsOpen && (
                  <div className="ml-3 pl-2.5 py-1 space-y-1.5">
                    <button className="flex items-center gap-2.5 text-white hover:text-[#269485] transition-colors w-full text-left py-1 text-xs font-medium">
                      <Calendar className="h-3.5 w-3.5 text-white" />
                      <span className="text-white">Plan</span>
                    </button>
                    <button className="flex items-center gap-2.5 text-white hover:text-[#269485] transition-colors w-full text-left py-1 text-xs font-medium">
                      <BookOpen className="h-3.5 w-3.5 text-white" />
                      <span className="text-white">Learn</span>
                    </button>
                    <button className="flex items-center gap-2.5 text-white hover:text-[#269485] transition-colors w-full text-left py-1 text-xs font-medium">
                      <ClipboardList className="h-3.5 w-3.5 text-white" />
                      <span className="text-white">Practice</span>
                    </button>
                    <button className="flex items-center gap-2.5 text-white hover:text-[#269485] transition-colors w-full text-left py-1 text-xs font-medium">
                      <RotateCcw className="h-3.5 w-3.5 text-white" />
                      <span className="text-white">Revise</span>
                    </button>
                    <button className="flex items-center gap-2.5 text-white hover:text-[#269485] transition-colors w-full text-left py-1 text-xs font-medium">
                      <BarChart3 className="h-3.5 w-3.5 text-white" />
                      <span className="text-white">Analyse</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Tutor Favorites Links */}
            <div className="space-y-1 pt-1">
<button className="flex w-full items-center gap-2.5 rounded-md px-2 py-1.5 text-xs text-white hover:bg-white/5 transition-colors">
                 <Heart className="h-4 w-4 text-white" />
                 <span className="text-white">Your Favourite Tutors</span>
               </button>
              {/* Recommended Tutors with user image */}
<button className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-xs text-white hover:bg-white/5 transition-colors">
                 <img
                   src="https://ik.imagekit.io/65r8trhr8/Screenshot_2026-08-25_111359-removebg-preview.png"
                   alt="Recommended Tutors"
                   className="h-5 w-5 object-contain"
                 />
                 <span className="text-white">Recommended Tutors</span>
               </button>
            </div>

            {/* Explore Tutors Section */}
            <div className="space-y-2 pt-1">
              <div className="text-[13px] font-semibold text-white px-1">
                Explore Tutors
              </div>
<button className="flex w-full items-start gap-2.5 rounded-md bg-black p-2 hover:bg-white/5 transition-all text-left">
                 <Bot className="h-4.5 w-4.5 text-white mt-0.5" />
                 <div>
                   <div className="font-semibold text-white text-xs">AI Tutors</div>
                   <div className="text-[10px] text-white/70 line-clamp-1">
                     Smart AI tutor for syllabus.
                   </div>
                 </div>
               </button>
               <button className="flex w-full items-start gap-2.5 rounded-md bg-black p-2 hover:bg-white/5 transition-all text-left">
                 <CheckCircle2 className="h-4.5 w-4.5 text-white mt-0.5" />
                 <div>
                   <div className="font-semibold text-white text-xs">Verified Teachers</div>
                   <div className="text-[10px] text-white/70 line-clamp-1">
                     AI co-teachers for live lessons.
                   </div>
                 </div>
               </button>
               <button className="flex w-full items-start gap-2.5 rounded-md bg-black p-2 hover:bg-white/5 transition-all text-left">
                 <Crown className="h-4.5 w-4.5 text-white mt-0.5" />
                 <div>
                   <div className="font-semibold text-white text-xs">Expert Tutor</div>
                   <div className="text-[10px] text-white/70 line-clamp-1">
                     Top authors & educators.
                   </div>
                 </div>
               </button>
            </div>

            {/* Custom Tools Section */}
            <div className="space-y-1 pt-1">
              <div className="text-[13px] font-semibold  text-white  px-1">
                Custom Tools
              </div>
<button className="flex w-full items-center gap-2.5 rounded-md bg-black px-2.5 py-2 text-xs text-white font-medium hover:bg-white/5 transition-colors border border-white/10">
                 <Wrench className="h-4 w-4 text-white" />
                 <span className="text-white">Tools</span>
               </button>
            </div>

            {/* My Space Section */}
            <div className="space-y-1 pt-1">
              <div className="text-[13px] font-semibold  text-white  px-1">
                My Space
              </div>
<button className="flex w-full items-center gap-2.5 rounded-md px-2 py-1.5 text-xs text-white hover:bg-white/5 transition-colors">
                 <History className="h-4 w-4 text-white" />
                 <span className="text-white">My Activity Log</span>
               </button>
            </div>

            {/* Download App Card matching exact reference design */}
            <div className="rounded-lg bg-black p-4 border border-neutral-500/20 space-y-3.5 text-center">
              <div className="font-bold text-white text-sm">Download our app</div>

              {/* Android / iOS toggle row */}
              <div className="flex items-center justify-center gap-2">
                <button
                  onClick={() => setAppOs('android')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all border ${
                    appOs === 'android'
                      ? 'bg-black text-white border border-neutral-500/20'
                      : 'bg-transparent text-gray-400 border-transparent hover:text-white'
                  }`}
                >
                  <BsAndroid2 className="h-4 w-4 text-white" />
                  <span>Android</span>
                </button>
                <button
                  onClick={() => setAppOs('ios')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all border ${
                    appOs === 'ios'
                      ? 'bg-black text-white border border-neutral-500/30'
                      : 'bg-transparent text-gray-400 border-transparent hover:text-white'
                  }`}
                >
                  <FaAppStoreIos className="h-4 w-4 text-white" />
                  <span>iOS</span>
                </button>
              </div>

              {/* QR Code Image */}
              <div className="bg-white r inline-block ">
                <img
                  src="https://ik.imagekit.io/65r8trhr8/Screenshot%202026-08-25%20112224.png"
                  alt="App QR Code"
                  className="h-30 w-30 p-1 object-contain mx-auto"
                />
              </div>

              {/* Scan subtitle */}
              <div className="flex items-center justify-center gap-1.5 text-[11px] font-medium text-gray-300">
                <span>Scan the QR code to get the app</span>
              </div>

              {/* OR Separator */}
              <div className="relative flex items-center justify-center my-1">
                <div className="w-full border-t border-neutral-500/30"></div>
                <span className="absolute bg-black px-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  OR
                </span>
              </div>

              {/* Send Download Link button */}
<button className="flex w-full items-center justify-center gap-2 rounded-md border border-neutral-500/30 bg-black py-2 text-xs font-semibold text-white hover:bg-white/5 hover:border-neutral-500/50 transition-all">
                 <LiaExternalLinkAltSolid className="h-4 w-4 text-white" />
                 <span>Send Download Link</span>
                 <ChevronRight className="h-3.5 w-3.5 text-white" />
               </button>
            </div>

            {/* Help & Support */}
            <div className="pt-1">
              <div className="text-[13px] font-semibold  text-white  px-1 mb-1">
                Help & Support
              </div>
<button className="flex w-full items-center gap-2.5 rounded-md px-2 py-1.5 text-xs text-white hover:bg-white/5 transition-colors">
                 <HelpCircle className="h-4 w-4 text-white" />
                 <span className="text-white">Help Center</span>
               </button>
            </div>
          </div>
        ) : (
          /* Collapsed Icon Rail */
          <div className="flex flex-col items-center gap-2.5 py-1">
<button className="h-7 w-7 flex items-center justify-center rounded-md text-white hover:bg-white/5 transition-colors" title="Goals">
               <Target className="h-4 w-4 text-white stroke-[1.8]" />
             </button>
             <button className="h-7 w-7 flex items-center justify-center rounded-md text-white hover:bg-white/5 transition-colors" title="Favourites">
               <Heart className="h-4 w-4 text-white stroke-[1.8]" />
             </button>
             <button className="h-7 w-7 flex items-center justify-center rounded-md text-white hover:bg-white/5 transition-colors" title="Recommended">
               <Sparkles className="h-4 w-4 text-white stroke-[1.8]" />
             </button>
             <button className="h-7 w-7 flex items-center justify-center rounded-md text-white hover:bg-white/5 transition-colors" title="AI Tutors">
               <Bot className="h-4 w-4 text-white stroke-[1.8]" />
             </button>
             <button className="h-7 w-7 flex items-center justify-center rounded-md text-white hover:bg-white/5 transition-colors" title="Verified Teachers">
               <CheckCircle2 className="h-4 w-4 text-white stroke-[1.8]" />
             </button>
             <button className="h-7 w-7 flex items-center justify-center rounded-md text-white hover:bg-white/5 transition-colors" title="Expert Tutor">
               <Crown className="h-4 w-4 text-white stroke-[1.8]" />
             </button>
             <button className="h-7 w-7 flex items-center justify-center rounded-md text-white hover:bg-white/5 transition-colors" title="Tools">
               <Wrench className="h-4 w-4 text-white stroke-[1.8]" />
             </button>
             <button className="h-7 w-7 flex items-center justify-center rounded-md text-white hover:bg-white/5 transition-colors" title="Activity Log">
               <History className="h-4 w-4 text-white stroke-[1.8]" />
             </button>
             <button className="h-7 w-7 flex items-center justify-center rounded-md text-white hover:bg-white/5 transition-colors" title="Help">
               <HelpCircle className="h-4 w-4 text-white stroke-[1.8]" />
             </button>
             <button className="h-7 w-7 flex items-center justify-center rounded-md text-white hover:bg-white/5 transition-colors" title="Report Bug">
               <Bug className="h-4 w-4 text-white stroke-[1.8]" />
             </button>
          </div>
        )}
      </div>

      {/* Sticky Bottom Actions (Using #269485 for Add Tokens & Avatar) */}
      <div className="p-2 bg-black">
        {isOpen ? (
          <div className="space-y-1.5 p-0.5">
            <button
              onClick={onOpenTokensModal}
              className="flex w-full items-center justify-center gap-2 rounded-md bg-[#269485] py-2 font-semibold text-xs text-white transition-all hover:brightness-110"
            >
              <PiCoinsLight className="h-5 w-5 text-white" />
              <span>Add Tokens</span>
            </button>

            <button className="flex w-full items-center justify-between rounded-md bg-black p-2 hover:bg-white/5 transition-all text-left border border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#269485] font-semibold text-white text-xs">
                 <img src="https://ik.imagekit.io/65r8trhr8/1775246525206.jpg" className="rounded-full" />
                </div>
                <div className="font-semibold text-white text-xs truncate max-w-[110px]">
                  Shivam Kumar
                </div>
              </div>
              <ChevronRight className="h-3.5 w-3.5 text-white" />
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-center py-1">
            <div className="flex h-8 w-8 items-center justify-center rounded-full  font-semibold text-white text-xs  cursor-pointer hover:scale-102 transition-transform">
                 <img src="https://ik.imagekit.io/65r8trhr8/1775246525206.jpg" className="rounded-full" />

            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
