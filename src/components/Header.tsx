'use client';

import React from 'react';
import { Bell, PanelLeftOpen, PanelLeftClose } from 'lucide-react';
import { PiCoinsLight } from 'react-icons/pi';
import { AiOutlineFire } from 'react-icons/ai';

interface HeaderProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  onOpenTokensModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  sidebarOpen,
  setSidebarOpen,
  onOpenTokensModal,
}) => {
  return (
    <header className="sticky top-0 z-30 flex h-14 w-full items-center justify-between bg-black px-4 md:px-6 backdrop-blur-md border-b border-neutral-500/20">
      {/* Left section: Sidebar toggle & mobile logo */}
      <div className="flex items-center ">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="flex h-7 w-7 items-center justify-center  bg-black text-neutral-400 hover:text-neutral-500 "
          title={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
        >
          {sidebarOpen ? <PanelLeftClose className="h-5 w-5" /> : <PanelLeftOpen className="h-5 w-5" />}
        </button>

        {!sidebarOpen && (
          <div className="flex items-center gap-2 md:hidden">
            <img
              src="https://ik.imagekit.io/65r8trhr8/yolearn-logoo%20(2).avif"
              alt="YoLearn Logo"
              className="h-7 w-auto object-contain"
            />
          </div>
        )}

        {/* Title */}
      
      </div>

      {/* Right section: Top Stats & User Controls */}
      <div className="flex items-center">
        {/* Streak Badge */}
        <div className="relative flex items-center gap-2 bg-black px-3 py-1.5 text-sm font-semibold text-white group">
          <AiOutlineFire className="h-5 w-5 text-neutral-400" />
          <span>1</span>
          <span className="absolute -bottom-9 left-1/2 -translate-x-1/2 bg-[#1a1a1a] text-gray-400 text-[11px] font-medium px-3 py-1.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-lg z-50 min-w-max">
            Streak
          </span>
        </div>

        <button
          onClick={onOpenTokensModal}
          className="relative flex items-center gap-1.5 rounded-full bg-black px-3.5 py-1.5 text-xs md:text-sm font-semibold text-white transition-all cursor-pointer group"
        >
          <div className="relative flex items-center justify-center">
            <PiCoinsLight className="h-5 w-5 text-neutral-400 transition-transform" />
          </div>
          <span className="transition-colors">16</span>
          <span className="absolute -bottom-9 left-1/2 -translate-x-1/2 bg-[#1a1a1a] text-gray-400 text-[11px] font-medium px-3 py-1.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-lg z-50 min-w-max">
            Tokens
          </span>
        </button>

        {/* Notification Bell */}
        <button className="relative flex h-8 w-8 items-center justify-center bg-black hover:text-white transition-colors group">
          <Bell className="h-4 w-4 text-neutral-400" />
          <span className="absolute -bottom-9 left-1/2 -translate-x-1/2 bg-[#1a1a1a] text-gray-400 text-[11px] font-medium px-3 py-1.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-lg z-50 min-w-max">
            Notifications
          </span>
        </button>

        {/* User Profile Avatar */}
        <div className="flex h-7 w-7 items-center justify-center rounded-full overflow-hidden  cursor-pointer ">
          <img 
            src="https://ik.imagekit.io/65r8trhr8/1775246525206.jpg" 
            alt="Profile" 
            className="h-full ml-1 w-full object-cover"
          />
        </div>
      </div>
    </header>
  );
};
