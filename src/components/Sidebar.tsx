'use client';

import React from 'react';
import { 
  Search, 
  Library as LibraryIcon, 
  Folder, 
  LayoutGrid, 
  Terminal, 
  Ellipsis, 
  Plus, 
  Sparkles,
  MessageSquare,
  SearchCode,
  SquarePen,
  PanelLeftClose
} from 'lucide-react';
import { UseCase } from '@/data/useCases';

interface SidebarProps {
  useCases: UseCase[];
  activeUseCaseId: string | null;
  onSelectUseCase: (id: string) => void;
  onReset: () => void;
  onToggleSidebar: () => void;
}

export default function Sidebar({ 
  useCases, 
  activeUseCaseId, 
  onSelectUseCase,
  onReset,
  onToggleSidebar
}: SidebarProps) {
  return (
    <aside className="w-[260px] bg-[#171717] text-[#ececf1] flex flex-col h-full border-r border-[#2f2f2f]/30 select-none">
      
      {/* Sidebar Header: ChatGPT Logo & Toggle Button */}
      <div className="p-3.5 flex items-center justify-between">
        {/* ChatGPT spiral logo placeholder */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={onReset}>
          <img src="/logo.jpg" alt="ChatGPT" className="w-6 h-6 rounded-md border border-[#2f2f2f]/60 object-cover select-none" />
          <span className="font-semibold text-[15px] text-white tracking-tight">ChatGPT</span>
        </div>
        
        {/* Panel collapse button */}
        <button 
          onClick={onToggleSidebar}
          className="p-1 rounded text-[#8e8ea0] hover:text-white hover:bg-[#212121] transition-colors duration-150 cursor-pointer"
          title="Close sidebar"
        >
          <PanelLeftClose className="w-4.5 h-4.5" />
        </button>
      </div>

      {/* New Chat Button */}
      <div className="px-3 pb-2">
        <button 
          onClick={onReset}
          className="w-full flex items-center justify-between px-3 py-2 bg-[#212121] hover:bg-[#2f2f2f] text-sm text-[#ececf1] font-medium rounded-lg border border-[#3f3f46]/20 transition-all duration-150 cursor-pointer shadow-sm active:scale-[0.99]"
        >
          <span className="text-[13px] font-medium">New chat</span>
          <SquarePen className="w-4 h-4 text-[#8e8ea0]" />
        </button>
      </div>

      {/* Navigation List (Matching Screenshot) */}
      <div className="px-3 py-1 space-y-0.5">
        <button className="w-full flex items-center gap-3 px-3 py-2 text-[13px] rounded-lg text-[#c5c5d2] hover:bg-[#212121] hover:text-white transition-colors duration-150 text-left cursor-pointer">
          <Search className="w-4 h-4 text-[#8e8ea0]" />
          <span>Search chats</span>
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2 text-[13px] rounded-lg text-[#c5c5d2] hover:bg-[#212121] hover:text-white transition-colors duration-150 text-left cursor-pointer">
          <LibraryIcon className="w-4 h-4 text-[#8e8ea0]" />
          <span>Library</span>
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2 text-[13px] rounded-lg text-[#c5c5d2] hover:bg-[#212121] hover:text-white transition-colors duration-150 text-left cursor-pointer">
          <Folder className="w-4 h-4 text-[#8e8ea0]" />
          <span>Projects</span>
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2 text-[13px] rounded-lg text-[#c5c5d2] hover:bg-[#212121] hover:text-white transition-colors duration-150 text-left cursor-pointer">
          <LayoutGrid className="w-4 h-4 text-[#8e8ea0]" />
          <span>Apps</span>
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2 text-[13px] rounded-lg text-[#c5c5d2] hover:bg-[#212121] hover:text-white transition-colors duration-150 text-left cursor-pointer">
          <Terminal className="w-4 h-4 text-[#8e8ea0]" />
          <span>Codex</span>
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2 text-[13px] rounded-lg text-[#c5c5d2] hover:bg-[#212121] hover:text-white transition-colors duration-150 text-left cursor-pointer">
          <Ellipsis className="w-4 h-4 text-[#8e8ea0]" />
          <span>More</span>
        </button>
      </div>

      {/* Divider */}
      <div className="h-px bg-[#2f2f2f]/30 my-2 mx-4" />

      {/* Predefined Scenarios (Recent Chats section) */}
      <div className="flex-1 overflow-y-auto px-3 space-y-0.5 scrollbar-thin scrollbar-thumb-[#2f2f2f]">
        <div className="text-[10px] font-bold text-[#8e8ea0] px-3 py-1.5 uppercase tracking-wider select-none">
          Recent Scenarios
        </div>
        
        {useCases.map((useCase) => {
          const isActive = useCase.id === activeUseCaseId;
          
          return (
            <button
              key={useCase.id}
              onClick={() => onSelectUseCase(useCase.id)}
              className={`w-full flex items-center gap-2.5 px-3 py-2 text-[13px] rounded-lg transition-all duration-150 text-left group relative ${
                isActive 
                  ? 'bg-[#2f2f2f] text-white font-medium' 
                  : 'text-[#c5c5d2] hover:bg-[#212121] hover:text-white'
              }`}
            >
              <MessageSquare className={`w-3.5 h-3.5 shrink-0 ${
                isActive ? 'text-emerald-400' : 'text-[#8e8ea0] group-hover:text-white'
              }`} />
              <span className="truncate flex-1">{useCase.name}</span>
              {isActive && (
                <span className="absolute left-1 top-2.5 bottom-2.5 w-1 bg-emerald-500 rounded-full" />
              )}
            </button>
          );
        })}
      </div>

      {/* User profile footer - Styled exactly like the screenshot ("TD Free") */}
      <div className="p-3 bg-[#0d0d0d] border-t border-[#2f2f2f]/20">
        <div className="flex items-center gap-3 px-2 py-1.5 rounded-lg hover:bg-[#212121] transition-colors duration-150 cursor-pointer">
          {/* Circular avatar with "TD" initials */}
          <div className="w-8 h-8 rounded-full bg-[#3c3d3e] text-white text-[12px] flex items-center justify-center font-semibold shrink-0">
            JD
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-sm font-medium text-white truncate leading-tight">John Doe</span>
            <span className="text-[11px] text-[#8e8ea0] leading-none mt-0.5">Free</span>
          </div>
        </div>
      </div>

    </aside>
  );
}
