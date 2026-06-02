'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { X, ShieldAlert, ClipboardCheck, LayoutGrid } from 'lucide-react';
import { UseCase } from '@/data/useCases';
import EvaluationCard from './EvaluationCard';
import ReflectionSection from './ReflectionSection';
import FeedbackSection from './FeedbackSection';

interface EvaluationDrawerProps {
  useCase: UseCase;
  isOpen: boolean;
  onClose: () => void;
  isLoading?: boolean;
}

export default function EvaluationDrawer({ useCase, isOpen, onClose, isLoading = false }: EvaluationDrawerProps) {
  // Determine context-aware reflection prompt based on surfaced signals
  const getReflectionPrompt = () => {
    const options: { question: string; description: string }[] = [];

    if (useCase.signals.missingContext?.examples?.length > 0) {
      options.push({
        question: "Would your decision change if the missing information were included?",
        description: "Consider the impact of the omitted context on your final choice."
      });
    }

    if (useCase.signals.hiddenAssumptions?.examples?.length > 0) {
      options.push({
        question: "Are these assumptions true for your situation?",
        description: "Evaluate if the default premises match your actual conditions."
      });
    }

    if (useCase.signals.uncertainty?.examples?.length > 0) {
      options.push({
        question: "What factors could cause this recommendation to change?",
        description: "Reflect on the external variables and volatile elements identified."
      });
    }

    if (useCase.signals.worthVerifying?.examples?.length > 0) {
      options.push({
        question: "Which of these points would you verify before acting on this advice?",
        description: "Identify the high-risk claims that warrant independent research."
      });
    }

    if (options.length === 0) {
      return {
        question: "Would your decision change if the missing information were included?",
        description: "Consider the impact of the omitted context on your final choice."
      };
    }

    // Deterministically pick one based on useCase.id for variety in the predefined scenarios
    const charSum = useCase.id.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0);
    const selectedIndex = charSum % options.length;
    return options[selectedIndex];
  };

  const reflectionPrompt = getReflectionPrompt();

  return (
    <motion.div
      initial={{ x: '100%', opacity: 0.9 }}
      animate={{ x: isOpen ? 0 : '100%', opacity: 1 }}
      exit={{ x: '100%', opacity: 0.9 }}
      transition={{ type: 'spring', damping: 26, stiffness: 220 }}
      className="fixed right-0 top-0 bottom-0 w-full sm:w-[450px] bg-[#1d1d1f] border-l border-[#2f2f2f] shadow-2xl flex flex-col z-45 h-full overflow-hidden"
    >
      {/* Drawer Header */}
      <div className="p-4 border-b border-[#2f2f2f] bg-[#171717] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <ShieldAlert className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white tracking-tight">AI Inspector</h2>
            <p className="text-[11px] text-[#8e8ea0] mt-0.5">
              Review important signals before relying on this response.
            </p>
          </div>
        </div>
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-[#2f2f2f] transition-all duration-150 cursor-pointer"
          aria-label="Close panel"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Drawer Body - Scrollable or Loading State */}
      {isLoading ? (
        <div className="flex-1 bg-[#1d1d1f] flex flex-col items-center justify-center select-none p-6 relative">
          <div className="relative flex flex-col items-center">
            {/* Outer pulsing glow */}
            <div className="absolute w-20 h-20 rounded-full bg-emerald-500/10 blur-xl animate-pulse" />
            
            {/* Circular Spinner */}
            <div className="relative w-12 h-12 rounded-full border-4 border-[#2f2f2f] border-t-emerald-500 animate-spin mb-4" />
            
            {/* Text Messages */}
            <h2 className="text-sm font-medium text-white tracking-tight mb-1">
              AI Inspector
            </h2>
            <p className="text-[11px] text-[#8e8ea0] text-center max-w-[280px]">
              Analyzing response structure and logic...
            </p>
          </div>
        </div>
      ) : (
        <>
          <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-[#2f2f2f] pb-24 relative min-h-0">
            
            {/* Card 1: Why Should I Pay Attention? */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-500/[0.03] to-emerald-500/[0.08] border border-emerald-500/25 relative overflow-hidden group shadow-inner">
              <div className="flex items-center gap-2 mb-2 select-none">
                <ClipboardCheck className="w-4 h-4 text-emerald-400" />
                <span className="text-xs uppercase font-bold text-emerald-400 tracking-wider">
                  Why Should I Pay Attention?
                </span>
              </div>
              <p className="text-xs text-gray-200 leading-relaxed italic">
                "{useCase.signals.quickSummary}"
              </p>
            </div>

            {/* Card 2: Simple Evaluation Overview */}
            <div className="p-4 rounded-xl bg-[#171717]/80 border border-[#2f2f2f] flex flex-col justify-center items-start space-y-1 relative overflow-hidden group">
              <div className="flex items-center gap-1.5 mb-1 select-none">
                <LayoutGrid className="w-3.5 h-3.5 text-gray-400" />
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                  Overview
                </span>
              </div>
              <span className="text-sm font-bold text-white tracking-tight">
                4 Things Worth Reviewing
              </span>
              <span className="text-xs text-[#8e8ea0]">
                These may influence how you interpret the response.
              </span>
            </div>

            {/* Evaluation Signals Cards */}
            <div className="space-y-3">
              <h3 className="text-xs uppercase font-bold text-gray-400 tracking-wider px-1 select-none">
                Key Things to Review
              </h3>
              
              {/* 1. Missing Context */}
              <EvaluationCard 
                signal={useCase.signals.missingContext} 
                type="missingContext" 
              />
              
              {/* 2. Hidden Assumptions */}
              <EvaluationCard 
                signal={useCase.signals.hiddenAssumptions} 
                type="hiddenAssumptions" 
              />
              
              {/* 3. Uncertainty */}
              <EvaluationCard 
                signal={useCase.signals.uncertainty} 
                type="uncertainty" 
              />
              
              {/* 4. Worth Verifying */}
              <EvaluationCard 
                signal={useCase.signals.worthVerifying} 
                type="worthVerifying" 
              />
            </div>

            {/* Reflection Section */}
            <div className="pt-2 border-t border-[#2f2f2f]">
              <ReflectionSection 
                question={reflectionPrompt.question} 
                description={reflectionPrompt.description} 
              />
            </div>
          </div>

          {/* Drawer Footer - Feedback */}
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-[#2f2f2f] bg-[#171717] z-50">
            <FeedbackSection />
          </div>
        </>
      )}
    </motion.div>
  );
}
