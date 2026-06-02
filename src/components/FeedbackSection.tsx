'use client';

import React, { useState } from 'react';
import { ThumbsUp, ThumbsDown, Check } from 'lucide-react';

export default function FeedbackSection() {
  const [feedbackGiven, setFeedbackGiven] = useState(false);
  const [selected, setSelected] = useState<'yes' | 'no' | null>(null);

  const handleFeedback = (type: 'yes' | 'no') => {
    setSelected(type);
    setFeedbackGiven(true);
  };

  return (
    <div className="p-4 bg-[#171717]/80 rounded-xl border border-[#2f2f2f] flex items-center justify-center min-h-[64px] shadow-sm transition-all duration-200 w-full">
      {!feedbackGiven ? (
        <div className="flex flex-col items-center justify-between gap-3 text-center sm:text-left sm:flex-row w-full">
          <div className="space-y-0.5">
            <h5 className="text-xs font-semibold text-gray-300">
              Did this help you evaluate the output?
            </h5>
            <p className="text-[10px] text-[#8e8ea0]">
              Help us refine the evaluation signals.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => handleFeedback('yes')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#212121] hover:bg-emerald-500/10 border border-[#2f2f2f] hover:border-emerald-500/30 text-xs font-medium text-[#c5c5d2] hover:text-emerald-400 transition-all duration-200 cursor-pointer active:scale-95"
            >
              <ThumbsUp className="w-3.5 h-3.5" />
              <span>Yes</span>
            </button>
            <button
              onClick={() => handleFeedback('no')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#212121] hover:bg-rose-500/10 border border-[#2f2f2f] hover:border-rose-500/30 text-xs font-medium text-[#c5c5d2] hover:text-rose-400 transition-all duration-200 cursor-pointer active:scale-95"
            >
              <ThumbsDown className="w-3.5 h-3.5" />
              <span>No</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center gap-1.5 px-4 py-2 text-xs text-emerald-400 font-semibold bg-emerald-500/5 border border-emerald-500/25 rounded-lg animate-in fade-in zoom-in-95 duration-200 select-none w-full text-center">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>Thanks for the feedback!</span>
        </div>
      )}
    </div>
  );
}
