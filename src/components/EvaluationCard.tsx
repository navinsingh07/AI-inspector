'use client';

import React from 'react';
import { 
  EyeOff, 
  BrainCircuit, 
  HelpCircle, 
  Puzzle, 
  CheckCircle2,
  Sparkles,
  LucideIcon
} from 'lucide-react';
import { EvaluationSignal } from '@/data/useCases';

interface EvaluationCardProps {
  signal: EvaluationSignal;
  type: 'missingContext' | 'hiddenAssumptions' | 'uncertainty' | 'reasoningGap' | 'worthVerifying' | 'trustSignals';
}

const colorMap = {
  yellow: {
    border: 'border-l-4 border-l-amber-500 border-[#2f2f2f]',
    bg: 'bg-amber-500/5 hover:bg-amber-500/[0.08]',
    text: 'text-amber-400',
    iconColor: 'text-amber-500'
  },
  blue: {
    border: 'border-l-4 border-l-blue-500 border-[#2f2f2f]',
    bg: 'bg-blue-500/5 hover:bg-blue-500/[0.08]',
    text: 'text-blue-400',
    iconColor: 'text-blue-500'
  },
  purple: {
    border: 'border-l-4 border-l-purple-500 border-[#2f2f2f]',
    bg: 'bg-purple-500/5 hover:bg-purple-500/[0.08]',
    text: 'text-purple-400',
    iconColor: 'text-purple-500'
  },
  orange: {
    border: 'border-l-4 border-l-orange-500 border-[#2f2f2f]',
    bg: 'bg-orange-500/5 hover:bg-orange-500/[0.08]',
    text: 'text-orange-400',
    iconColor: 'text-orange-500'
  },
  green: {
    border: 'border-l-4 border-l-emerald-500 border-[#2f2f2f]',
    bg: 'bg-emerald-500/5 hover:bg-emerald-500/[0.08]',
    text: 'text-emerald-400',
    iconColor: 'text-emerald-500'
  },
  teal: {
    border: 'border-l-4 border-l-teal-500 border-[#2f2f2f]',
    bg: 'bg-teal-500/5 hover:bg-teal-500/[0.08]',
    text: 'text-teal-400',
    iconColor: 'text-teal-500'
  }
};

const iconMap: Record<string, LucideIcon> = {
  missingContext: EyeOff,
  hiddenAssumptions: BrainCircuit,
  uncertainty: HelpCircle,
  reasoningGap: Puzzle,
  worthVerifying: CheckCircle2,
  trustSignals: Sparkles
};

export default function EvaluationCard({ signal, type }: EvaluationCardProps) {
  const styles = colorMap[signal.color] || colorMap.blue;
  const Icon = iconMap[type] || HelpCircle;

  return (
    <div className={`p-4 rounded-xl border ${styles.border} ${styles.bg} transition-all duration-200 shadow-sm`}>
      <div className="flex items-start gap-3">
        {/* Icon Container */}
        <div className={`p-1.5 rounded-lg bg-white/5 border border-white/5 ${styles.iconColor} shrink-0`}>
          <Icon className="w-4 h-4" />
        </div>
        
        {/* Info Area */}
        <div className="flex-1 space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-sm font-semibold text-white tracking-tight">
              {signal.title}
            </h4>
          </div>

          <p className="text-xs text-[#a1a1aa] leading-relaxed">
            {signal.description}
          </p>

          {/* Things to Consider Bullet List */}
          {signal.examples && signal.examples.length > 0 && (
            <div className="pt-3 border-t border-[#2f2f2f]/40 mt-3">
              <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider block mb-2 select-none">
                Things to Consider:
              </span>
              <ul className="space-y-1.5">
                {signal.examples.map((example, index) => (
                  <li key={index} className="text-xs text-gray-200 flex items-start gap-2 leading-relaxed">
                    <span className={`h-1.5 w-1.5 rounded-full shrink-0 mt-1.5 ${styles.iconColor}`} />
                    <span>{example}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Why This Matters */}
          {signal.whyItMatters && (
            <div className="pt-3 border-t border-[#2f2f2f]/40 mt-3">
              <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider block mb-2 select-none">
                Why This Matters:
              </span>
              <p className="text-xs text-gray-200 leading-relaxed">
                {signal.whyItMatters}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
