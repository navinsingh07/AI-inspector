'use client';

import React from 'react';
import { HelpCircle, Sparkles } from 'lucide-react';

interface ReflectionSectionProps {
  question: string;
  description: string;
}

export default function ReflectionSection({ question, description }: ReflectionSectionProps) {
  return (
    <div className="p-4 rounded-xl bg-neutral-900 border border-[#2f2f2f] shadow-inner space-y-2 relative overflow-hidden group">
      {/* Decorative Glow */}
      <div className="absolute -right-12 -top-12 w-24 h-24 bg-emerald-500/5 rounded-full blur-xl group-hover:bg-emerald-500/10 transition-all duration-300" />
      
      <div className="flex items-center gap-2">
        <div className="p-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          <Sparkles className="w-3.5 h-3.5" />
        </div>
        <h4 className="text-xs uppercase font-bold text-emerald-400 tracking-wider select-none">
          Before You Decide
        </h4>
      </div>

      <div className="space-y-1">
        <h5 className="text-sm font-semibold text-white leading-snug">
          {question}
        </h5>
        <p className="text-xs text-gray-400 leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}
