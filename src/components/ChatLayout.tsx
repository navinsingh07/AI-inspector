'use client';

import React, { useState } from 'react';
import { useCases, UseCase } from '@/data/useCases';
import Sidebar from './Sidebar';
import ChatMessage from './ChatMessage';
import AIResponse from './AIResponse';
import EvaluateButton from './EvaluateButton';
import EvaluationDrawer from './EvaluationDrawer';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUp,
  Sparkles,
  PanelLeftOpen,
  Search,
  PenTool,
  FileText,
  Code,
  Mail,
  BookOpen,
  Briefcase
} from 'lucide-react';

export default function ChatLayout() {
  const [activeUseCaseId, setActiveUseCaseId] = useState<string | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [isInspectorLoading, setIsInspectorLoading] = useState<boolean>(false);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  const [inputValue, setInputValue] = useState<string>('');

  const handleOpenInspector = () => {
    setIsDrawerOpen(true);
    setIsInspectorLoading(true);
    setTimeout(() => {
      setIsInspectorLoading(false);
    }, 1500);
  };
  const [chatHistory, setChatHistory] = useState<Array<{ type: 'user' | 'ai', text: string }>>([]);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [modelMenuOpen, setModelMenuOpen] = useState<boolean>(false);

  const activeUseCase = useCases.find(uc => uc.id === activeUseCaseId) || null;

  const handleSelectUseCase = (id: string) => {
    setActiveUseCaseId(id);
    setIsDrawerOpen(false); // Close drawer initially when switching
    setChatHistory([]); // Reset custom messages
  };

  const handleReset = () => {
    setActiveUseCaseId(null);
    setIsDrawerOpen(false);
    setChatHistory([]);
    setInputValue('');
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMsg = inputValue.trim();
    setChatHistory(prev => [...prev, { type: 'user', text: userMsg }]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      setIsTyping(false);
      setChatHistory(prev => [
        ...prev,
        {
          type: 'ai',
          text: `This is a simulated AI Assistant response. To test the **AI Inspector** feature, please select one of the predefined use cases below the input box on the home screen or click them in the sidebar under "Recent Scenarios". They contain pre-configured evaluation signals such as missing context, hidden assumptions, and reasoning gaps.`
        }
      ]);
    }, 1500);
  };

  // Helper to map icon name to Lucide Icon component
  const getUseCaseIcon = (iconName: string) => {
    switch (iconName) {
      case 'Search': return <Search className="w-3.5 h-3.5" />;
      case 'PenTool': return <PenTool className="w-3.5 h-3.5" />;
      case 'FileText': return <FileText className="w-3.5 h-3.5" />;
      case 'Code': return <Code className="w-3.5 h-3.5" />;
      case 'Mail': return <Mail className="w-3.5 h-3.5" />;
      case 'BookOpen': return <BookOpen className="w-3.5 h-3.5" />;
      case 'Briefcase': return <Briefcase className="w-3.5 h-3.5" />;
      default: return <Search className="w-3.5 h-3.5" />;
    }
  };

  const showHomeScreen = activeUseCaseId === null && chatHistory.length === 0;

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#000000] text-[#ececf1] font-sans">

      {/* Left Sidebar */}
      <div className={`shrink-0 transition-all duration-300 ${sidebarOpen ? 'w-[260px]' : 'w-0 overflow-hidden'}`}>
        <Sidebar
          useCases={useCases}
          activeUseCaseId={activeUseCaseId}
          onSelectUseCase={handleSelectUseCase}
          onReset={handleReset}
          onToggleSidebar={() => setSidebarOpen(false)}
        />
      </div>

      {/* Sidebar Expand Button (visible only when sidebar is closed) */}
      {!sidebarOpen && (
        <button
          onClick={() => setSidebarOpen(true)}
          className="absolute top-3.5 left-4 z-20 p-1.5 rounded text-[#8e8ea0] hover:text-white hover:bg-[#212121] transition-colors duration-150 cursor-pointer bg-[#000000]/60 border border-[#2f2f2f]/30"
          title="Open sidebar"
        >
          <PanelLeftOpen className="w-4.5 h-4.5" />
        </button>
      )}

      {/* Main Chat Area */}
      <div className={`flex-1 flex flex-col min-w-0 bg-[#000000] relative h-full transition-all duration-300 ${isDrawerOpen ? 'lg:mr-[450px]' : 'mr-0'
        }`}>

        {/* Top Header */}
        <header className="h-14 border-b border-[#2f2f2f]/20 flex items-center justify-between px-4 bg-[#000000] sticky top-0 z-10 select-none">
          <div className="flex items-center gap-3">
            {/* Added spacer to prevent overlaps if sidebar is closed */}
            {!sidebarOpen && <div className="w-8" />}

            {/* Custom Model Selector (Matching "ChatGPT v" style from screenshot) */}
            <div className="relative">
              <button
                onClick={() => setModelMenuOpen(!modelMenuOpen)}
                className="font-semibold text-white text-[15px] tracking-tight flex items-center gap-1.5 hover:bg-[#212121] px-2.5 py-1.5 rounded-lg transition-colors duration-150 cursor-pointer"
              >
                <span>ChatGPT</span>
                <span className="text-[10px] text-[#8e8ea0]">▼</span>
              </button>

              {/* Dropdown Menu */}
              {modelMenuOpen && (
                <>
                  <div className="fixed inset-0 z-20" onClick={() => setModelMenuOpen(false)} />
                  <div className="absolute left-0 mt-1.5 w-64 bg-[#171717] border border-[#2f2f2f] rounded-xl shadow-2xl p-1.5 z-30 animate-in fade-in slide-in-from-top-1 duration-150">
                    <div className="text-[10px] font-bold text-[#8e8ea0] px-2.5 py-1.5 uppercase tracking-wider">
                      Sandbox Actions
                    </div>
                    <button
                      onClick={() => {
                        handleReset();
                        setModelMenuOpen(false);
                      }}
                      className="w-full text-left px-2.5 py-2 text-[13px] rounded-lg text-emerald-400 hover:bg-[#212121] font-semibold transition-colors duration-150 cursor-pointer flex items-center justify-between"
                    >
                      <span>✨ New chat (agenda screen)</span>
                    </button>
                    <div className="h-px bg-[#2f2f2f]/30 my-1" />
                    <div className="text-[10px] font-bold text-[#8e8ea0] px-2.5 py-1.5 uppercase tracking-wider">
                      Switch Pre-defined prompts
                    </div>
                    {useCases.map(uc => (
                      <button
                        key={uc.id}
                        onClick={() => {
                          handleSelectUseCase(uc.id);
                          setModelMenuOpen(false);
                        }}
                        className={`w-full text-left px-2.5 py-2 text-[13px] rounded-lg transition-colors duration-150 cursor-pointer flex items-center gap-2 ${uc.id === activeUseCaseId
                          ? 'bg-[#2f2f2f] text-white font-medium'
                          : 'text-gray-300 hover:bg-[#212121]'
                          }`}
                      >
                        {getUseCaseIcon(uc.icon)}
                        <span className="truncate">{uc.name}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Inspector Beta Badge */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-xs font-semibold select-none">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Inspector Beta</span>
            </div>
          </div>
        </header>

        {/* Home Screen View OR Chat History view */}
        {showHomeScreen ? (
          /* HOMEPAGE LAYOUT (Matching screenshot layout) */
          <div className="flex-1 overflow-y-auto px-4 py-8 flex flex-col justify-center scrollbar-none">
            <div className="max-w-2xl mx-auto w-full flex flex-col items-center select-none py-10 animate-in fade-in duration-300">

              {/* ChatGPT Spiral Icon Wrapper */}
              <div className="w-12 h-12 rounded-xl overflow-hidden mb-6 shadow-md border border-[#2f2f2f]/40">
                <img src="/logo.jpg" alt="ChatGPT Logo" className="w-full h-full object-cover select-none" />
              </div>

              {/* Centered Heading */}
              <h1 className="text-3xl font-semibold text-white mb-8 tracking-tight text-center">
                What's on the agenda today?
              </h1>

              {/* Centered Capsule Input Box */}
              <div className="w-full mb-8">
                <form onSubmit={handleSendMessage} className="relative flex items-center bg-[#212121] hover:bg-[#212121]/95 border border-[#2f2f2f] rounded-3xl p-1.5 px-3.5 transition-all duration-200 shadow-xl focus-within:border-emerald-500/40">
                  <span className="text-[#8e8ea0] pl-1 pr-1.5 select-none font-semibold text-lg cursor-default">+</span>
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Ask Anything..."
                    className="flex-1 bg-transparent text-white px-2 py-2.5 focus:outline-none text-[15px]"
                  />
                  <button
                    type="submit"
                    disabled={!inputValue.trim()}
                    className="p-2 rounded-full bg-[#3c3d3e] text-white disabled:bg-[#3c3d3e]/20 disabled:text-[#8e8ea0]/30 transition-all duration-200 cursor-pointer disabled:cursor-not-allowed shadow-sm"
                  >
                    <ArrowUp className="w-4.5 h-4.5" />
                  </button>
                </form>
              </div>

              {/* Predefined Scenarios (Below the input box) */}
              <div className="w-full">
                <div className="text-[11px] font-bold text-[#8e8ea0] uppercase tracking-wider mb-4 text-center px-4">
                  Select a pre-defined prompt to test AI Inspector evaluation signals
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {useCases.map((useCase) => (
                    <button
                      key={useCase.id}
                      onClick={() => handleSelectUseCase(useCase.id)}
                      className="flex flex-col items-start text-left p-3.5 rounded-2xl border border-[#2f2f2f]/60 bg-[#0d0d0d]/40 hover:bg-[#171717] hover:border-emerald-500/50 transition-all duration-200 cursor-pointer shadow-md relative group hover:scale-[1.01]"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                          {getUseCaseIcon(useCase.icon)}
                          {useCase.name}
                        </span>
                      </div>
                      <p className="text-[#ececf1] text-[13.5px] font-medium line-clamp-1 mb-2 group-hover:text-white">
                        "{useCase.prompt}"
                      </p>

                      {/* Evaluation Signals Hints inside each card */}
                      <div className="flex flex-wrap gap-1">
                        {useCase.id === 'research' && (
                          <>
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 font-medium">Missing Context</span>
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-400 border border-purple-500/20 font-medium">Uncertainty</span>
                          </>
                        )}
                        {useCase.id === 'coding' && (
                          <>
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 font-medium">Assumptions</span>
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-orange-500/10 text-orange-400 border border-orange-500/20 font-medium">Reasoning Gaps</span>
                          </>
                        )}
                        {useCase.id === 'business-strategy' && (
                          <>
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 font-medium">Missing Context</span>
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-green-500/10 text-green-400 border border-green-500/20 font-medium">Worth Verifying</span>
                          </>
                        )}
                        {useCase.id === 'content-writing' && (
                          <>
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 font-medium">Assumptions</span>
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-400 border border-purple-500/20 font-medium">Uncertainty</span>
                          </>
                        )}
                        {useCase.id === 'resume-writing' && (
                          <>
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 font-medium">Context</span>
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 font-medium">Assumptions</span>
                          </>
                        )}
                        {useCase.id === 'email-writing' && (
                          <>
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-400 border border-purple-500/20 font-medium">Uncertainty</span>
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-green-500/10 text-green-400 border border-green-500/20 font-medium">Verify Logistics</span>
                          </>
                        )}
                        {useCase.id === 'learning' && (
                          <>
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 font-medium">Variables</span>
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-orange-500/10 text-orange-400 border border-orange-500/20 font-medium">Reasoning Gaps</span>
                          </>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>


            </div>
          </div>
        ) : (
          /* ACTIVE CHAT SYSTEM VIEW */
          <div className="flex-1 overflow-y-auto px-4 md:px-6 py-6 space-y-6 scrollbar-thin scrollbar-thumb-[#2f2f2f]">
            <div className="max-w-3xl mx-auto space-y-6">

              {/* Custom Conversation History (if user inputs messages) */}
              {chatHistory.map((msg, index) => (
                <div key={index} className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-200">
                  {msg.type === 'user' ? (
                    <ChatMessage prompt={msg.text} />
                  ) : (
                    <div className="bg-[#171717]/30 rounded-2xl border border-[#2f2f2f]/30">
                      <AIResponse content={msg.text} />
                      <EvaluateButton
                        onClick={handleOpenInspector}
                        isOpen={isDrawerOpen}
                        isLoading={isInspectorLoading}
                      />
                    </div>
                  )}
                </div>
              ))}

              {/* Default Active Predefined Use Case */}
              {chatHistory.length === 0 && activeUseCase && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  {/* User Prompt Message */}
                  <ChatMessage prompt={activeUseCase.prompt} />

                  {/* AI Assistant Response */}
                  <div className="bg-[#171717]/30 rounded-2xl border border-[#2f2f2f]/30">
                    <AIResponse content={activeUseCase.response} />

                    {/* Evaluate Button */}
                    <EvaluateButton
                      onClick={handleOpenInspector}
                      isOpen={isDrawerOpen}
                      isLoading={isInspectorLoading}
                    />
                  </div>
                </div>
              )}

              {/* Typing Simulator */}
              {isTyping && (
                <div className="flex gap-4 md:gap-6 px-4 md:px-6 py-6 animate-pulse">
                  <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="text-[11px] font-semibold text-emerald-400">AI Assistant thinking...</div>
                    <div className="h-4 bg-[#2f2f2f] rounded w-3/4 animate-pulse"></div>
                    <div className="h-4 bg-[#2f2f2f] rounded w-1/2 animate-pulse"></div>
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

        {/* Bottom Input Area (Visible only when not on home screen) */}
        {!showHomeScreen && (
          <footer className="p-4 bg-gradient-to-t from-[#000000] via-[#000000] to-transparent sticky bottom-0 select-none animate-in fade-in duration-200">
            <div className="max-w-3xl mx-auto space-y-2">
              <form onSubmit={handleSendMessage} className="relative flex items-center bg-[#212121] hover:bg-[#212121]/95 border border-[#2f2f2f] rounded-3xl p-1.5 px-3.5 transition-all duration-200 shadow-xl focus-within:border-emerald-500/40">
                <span className="text-[#8e8ea0] pl-1 pr-1.5 select-none font-semibold text-lg cursor-default">+</span>
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask a follow-up or message AI Assistant..."
                  className="flex-1 bg-transparent text-white px-2 py-2 focus:outline-none text-[15px]"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim()}
                  className="p-2 rounded-full bg-[#3c3d3e] text-white disabled:bg-[#3c3d3e]/20 disabled:text-[#8e8ea0]/30 transition-all duration-200 cursor-pointer disabled:cursor-not-allowed shadow-sm"
                >
                  <ArrowUp className="w-4.5 h-4.5" />
                </button>
              </form>
            </div>
          </footer>
        )}
      </div>

      {/* Right Drawer (AI Inspector Panel) */}
      <AnimatePresence>
        {isDrawerOpen && activeUseCase && (
          <EvaluationDrawer
            useCase={activeUseCase}
            isOpen={isDrawerOpen}
            onClose={() => {
              setIsDrawerOpen(false);
              setIsInspectorLoading(false);
            }}
            isLoading={isInspectorLoading}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
