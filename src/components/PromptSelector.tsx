'use client';

import React, { useState, useRef, useEffect } from 'react';
import { 
  ChevronDown, 
  Search,
  PenTool,
  FileText,
  Code,
  Mail,
  BookOpen,
  Briefcase,
  HelpCircle
} from 'lucide-react';
import { UseCase } from '@/data/useCases';

interface PromptSelectorProps {
  useCases: UseCase[];
  activeUseCaseId: string;
  onSelectUseCase: (id: string) => void;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Search,
  PenTool,
  FileText,
  Code,
  Mail,
  BookOpen,
  Briefcase
};

export default function PromptSelector({
  useCases,
  activeUseCaseId,
  onSelectUseCase
}: PromptSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const activeUseCase = useCases.find(uc => uc.id === activeUseCaseId);
  const ActiveIcon = activeUseCase ? (iconMap[activeUseCase.icon] || HelpCircle) : HelpCircle;

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="w-full space-y-4">
      {/* Selector Label & Dropdown Container */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-[#212121] p-4 rounded-xl border border-[#2f2f2f] shadow-md">
        <div>
          <h2 className="text-sm font-semibold text-gray-300">Select Use Case</h2>
          <p className="text-xs text-[#8e8ea0] mt-0.5">Choose a scenario to see how AI Inspector analyzes the response.</p>
        </div>

        {/* Dropdown Select (shadcn/ui style) */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-full md:w-[240px] flex items-center justify-between gap-3 px-4 py-2.5 bg-[#2f2f2f] hover:bg-[#3f3f46]/40 text-white text-sm rounded-lg border border-[#3f3f46]/50 transition-all duration-200 shadow-sm cursor-pointer focus:outline-none focus:ring-1 focus:ring-emerald-500/50"
          >
            <div className="flex items-center gap-2.5 truncate">
              {activeUseCase && <ActiveIcon className="w-4 h-4 text-emerald-400 shrink-0" />}
              <span className="truncate">{activeUseCase ? activeUseCase.name : 'Select Use Case'}</span>
            </div>
            <ChevronDown className={`w-4 h-4 text-[#8e8ea0] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
          </button>

          {isOpen && (
            <div className="absolute right-0 mt-2 w-full md:w-[240px] bg-[#2f2f2f] border border-[#3f3f46] rounded-lg shadow-xl z-50 py-1 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150">
              {useCases.map((uc) => {
                const UcIcon = iconMap[uc.icon] || HelpCircle;
                const isSelected = uc.id === activeUseCaseId;
                
                return (
                  <button
                    key={uc.id}
                    onClick={() => {
                      onSelectUseCase(uc.id);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-left text-sm transition-colors duration-150 ${
                      isSelected 
                        ? 'bg-emerald-500/10 text-emerald-400 font-medium' 
                        : 'text-gray-300 hover:bg-[#3f3f46] hover:text-white'
                    }`}
                  >
                    <UcIcon className={`w-4 h-4 shrink-0 ${isSelected ? 'text-emerald-400' : 'text-gray-400'}`} />
                    <span>{uc.name}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Quick Access Pills */}
      <div className="flex flex-wrap items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        <span className="text-xs text-[#8e8ea0] mr-1 hidden sm:inline">Quick select:</span>
        {useCases.map((uc) => {
          const UcIcon = iconMap[uc.icon] || HelpCircle;
          const isSelected = uc.id === activeUseCaseId;

          return (
            <button
              key={uc.id}
              onClick={() => onSelectUseCase(uc.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-full border transition-all duration-200 cursor-pointer ${
                isSelected
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 font-medium shadow-sm shadow-emerald-500/5'
                  : 'bg-[#212121] text-[#c5c5d2] border-[#2f2f2f] hover:bg-[#2f2f2f] hover:text-white'
              }`}
            >
              <UcIcon className="w-3.5 h-3.5 shrink-0" />
              <span>{uc.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
