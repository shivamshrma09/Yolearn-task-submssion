'use client';

import React from 'react';
import { X, Check } from 'lucide-react';
import { PiCoinsLight } from 'react-icons/pi';

interface AddTokensModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddTokens: (amount: number) => void;
}

export const AddTokensModal: React.FC<AddTokensModalProps> = ({
  isOpen,
  onClose,
  onAddTokens,
}) => {
  if (!isOpen) return null;

  const tokenPacks = [
    { tokens: 50, price: '₹99', popular: false },
    { tokens: 150, price: '₹249', popular: true },
    { tokens: 500, price: '₹699', popular: false },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="relative w-full max-w-md rounded-2xl bg-[#111111] p-6 border border-neutral-800 shadow-2xl space-y-6">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#1a1a1a] text-gray-400 hover:text-white transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-amber-500 to-yellow-300 text-black shadow-lg">
            <PiCoinsLight className="h-7 w-7 text-black" />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-white">Add Tokens</h3>
            <p className="text-xs text-gray-400">Unlock AI Tutors & Practice Mock Tests</p>
          </div>
        </div>

        {/* Token Packs */}
        <div className="space-y-3">
          {tokenPacks.map((pack) => (
            <div
              key={pack.tokens}
              onClick={() => {
                onAddTokens(pack.tokens);
                onClose();
              }}
              className={`group relative flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                pack.popular
                  ? 'bg-[#111111] border-[#269485] shadow-[0_0_15px_rgba(38,148,133,0.25)]'
                  : 'bg-[#111111] border-neutral-800 hover:border-gray-500'
              }`}
            >
              {pack.popular && (
                <span className="absolute -top-2.5 right-4 bg-[#269485] text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  Best Value
                </span>
              )}
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400 font-bold">
                  <PiCoinsLight className="h-5 w-5 text-amber-400" />
                </div>
                <div>
                  <div className="font-extrabold text-white text-base">{pack.tokens} Tokens</div>
                  <div className="text-[11px] text-gray-400">Instant activation</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="font-bold text-white text-lg">{pack.price}</span>
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#269485] text-white font-bold group-hover:scale-105 transition-transform">
                  <Check className="h-4 w-4" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center text-xs text-gray-400">
          🔒 Secure 256-bit encrypted checkout
        </div>
      </div>
    </div>
  );
};
