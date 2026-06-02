'use client';

import React from 'react';

interface ChatMessageProps {
  prompt: string;
}

export default function ChatMessage({ prompt }: ChatMessageProps) {
  return (
    <div className="w-full py-6 flex gap-4 md:gap-6 px-4 md:px-6 bg-[#212121]/30 rounded-2xl border border-[#2f2f2f]/30">
      {/* User Avatar */}
      <div className="w-8 h-8 rounded-full bg-emerald-700 text-white text-xs flex items-center justify-center font-semibold shrink-0 select-none shadow-inner">
        JD
      </div>
      
      {/* Message Content */}
      <div className="flex-1 space-y-1">
        <div className="text-[11px] font-semibold text-gray-400 select-none uppercase tracking-wider">
          You
        </div>
        <div className="text-gray-100 text-base leading-relaxed whitespace-pre-wrap">
          {prompt}
        </div>
      </div>
    </div>
  );
}
