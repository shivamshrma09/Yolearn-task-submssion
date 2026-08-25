'use client';

import React, { useState } from 'react';
import { Header } from '@/components/Header';
import { Sidebar } from '@/components/Sidebar';
import { TodayPlanCarousel } from '@/components/TodayPlanCarousel';
import { AnalysisSection } from '@/components/AnalysisSection';
import { AddTokensModal } from '@/components/AddTokensModal';
import { ProgressSidebar } from '@/components/ProgressSidebar';
import { MockTestModal } from '@/components/MockTestModal';
import { MainActionBanners } from '@/components/MainActionBanners';

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [tokensCount, setTokensCount] = useState(16);
  const [isTokensModalOpen, setIsTokensModalOpen] = useState(false);
  const [isMockTestModalOpen, setIsMockTestModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleAddTokens = (amount: number) => {
    setTokensCount((prev) => prev + amount);
    showToast(`Successfully added ${amount} tokens! Total: ${tokensCount + amount}`);
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans selection:bg-[#00E5CC] selection:text-black">
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-2xl bg-[#00E5CC] px-4 py-3 text-sm font-bold text-black shadow-[0_0_20px_rgba(0,229,204,0.5)] animate-in fade-in slide-in-from-bottom-4 duration-300">
          <span>✨</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* App Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        onOpenTokensModal={() => setIsTokensModalOpen(true)}
      />

      {/* Main Content Area */}
        <div
          className={`flex-1 flex flex-col transition-all duration-300 ${
            sidebarOpen ? 'pl-0 md:pl-64' : 'pl-0 md:pl-16'
          } lg:pr-80`}
        >
        {/* Top Header */}
        <Header
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          onOpenTokensModal={() => setIsTokensModalOpen(true)}
        />

        {/* Dashboard Main Scroll Container */}
        <main className="flex-1 p-4 md:p-6 lg:p-8 space-y-6 w-full mx-auto">
          {/* Section 1: Today's Plan Carousel */}
          <TodayPlanCarousel onActionTrigger={showToast} />

          {/* Section 2: Main Action Banners */}
          <MainActionBanners
            onStartMockTest={() => setIsMockTestModalOpen(true)}
          />

          {/* Section 3: Analysis (Subject Progress, Accuracy, Weak Topics, Recent Attempts) */}
          <AnalysisSection onActionTrigger={showToast} />
        </main>
</div>

        {/* Progress Sidebar - Right Side */}
        <ProgressSidebar />

        {/* Interactive Modals */}
      <AddTokensModal
        isOpen={isTokensModalOpen}
        onClose={() => setIsTokensModalOpen(false)}
        onAddTokens={handleAddTokens}
      />

      <MockTestModal
        isOpen={isMockTestModalOpen}
        onClose={() => setIsMockTestModalOpen(false)}
        onConfirmStart={() => showToast('🚀 Starting Board Mock Exam! Good luck!')}
      />
    </div>
  );
}
