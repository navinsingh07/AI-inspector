'use client';

import React from 'react';
import { ShieldAlert, Sparkles } from 'lucide-react';

interface EvaluateButtonProps {
  onClick: () => void;
  isOpen: boolean;
  isLoading?: boolean;
}

export default function EvaluateButton({ onClick, isOpen, isLoading = false }: EvaluateButtonProps) {
  return (
    <div className="w-full py-4 flex justify-start pl-12 md:pl-16 pr-4 md:pr-6 mt-2">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider select-none">
          Evaluate This Output
        </span>
        <button
          onClick={onClick}
          disabled={isOpen || isLoading}
          className={`flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-800/40 disabled:text-gray-400/80 disabled:cursor-not-allowed text-white font-medium rounded-full text-sm transition-all duration-300 shadow-lg shadow-emerald-950/20 hover:shadow-emerald-500/10 hover:scale-[1.02] active:scale-[0.98] cursor-pointer group`}
        >
          {isLoading ? (
            <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-1" />
          ) : (
            <ShieldAlert className="w-4 h-4 text-emerald-100 group-hover:scale-110 transition-transform duration-200" />
          )}
          <span>{isLoading ? 'Loading AI Inspector...' : isOpen ? 'AI Inspector Open' : 'Open AI Inspector'}</span>
          {!isLoading && !isOpen && (
            <span className="flex h-2 w-2 relative ml-1">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-300"></span>
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
