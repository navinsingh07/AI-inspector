'use client';

import React from 'react';
import { Sparkles } from 'lucide-react';

interface AIResponseProps {
  content: string;
}

export default function AIResponse({ content }: AIResponseProps) {
  // Line-by-line markdown parser to output clean JSX
  const renderContent = (text: string) => {
    const lines = text.split('\n');
    const elements: React.ReactNode[] = [];
    
    let currentListItems: React.ReactNode[] = [];
    let activeListType: 'ul' | 'ol' | null = null;
    
    let inTable = false;
    let tableLines: string[] = [];
    
    let inCodeBlock = false;
    let codeBlockLines: string[] = [];

    const flushList = (key: string | number) => {
      if (activeListType && currentListItems.length > 0) {
        if (activeListType === 'ul') {
          elements.push(
            <ul key={`ul-${key}`} className="list-disc pl-6 my-3 space-y-1.5 text-gray-300">
              {currentListItems}
            </ul>
          );
        } else {
          elements.push(
            <ol key={`ol-${key}`} className="list-decimal pl-6 my-3 space-y-1.5 text-gray-300">
              {currentListItems}
            </ol>
          );
        }
        currentListItems = [];
        activeListType = null;
      }
    };

    const flushTable = (key: string | number) => {
      if (inTable && tableLines.length > 0) {
        elements.push(renderTable(tableLines.join('\n'), `table-${key}`));
        tableLines = [];
        inTable = false;
      }
    };

    const flushCodeBlock = (key: string | number) => {
      if (inCodeBlock && codeBlockLines.length > 0) {
        elements.push(
          <div key={`code-${key}`} className="bg-[#171717] border border-[#2f2f2f] rounded-xl p-4 my-4 font-mono text-xs overflow-x-auto shadow-inner text-emerald-300">
            <pre><code>{codeBlockLines.join('\n')}</code></pre>
          </div>
        );
        codeBlockLines = [];
        inCodeBlock = false;
      }
    };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const trimmed = line.trim();

      // Handle Code Blocks
      if (trimmed.startsWith('```')) {
        if (inCodeBlock) {
          flushCodeBlock(i);
        } else {
          flushList(i);
          flushTable(i);
          inCodeBlock = true;
        }
        continue;
      }

      if (inCodeBlock) {
        codeBlockLines.push(line);
        continue;
      }

      // Handle Tables
      if (trimmed.startsWith('|')) {
        flushList(i);
        inTable = true;
        tableLines.push(line);
        continue;
      } else if (inTable) {
        flushTable(i);
      }

      // Handle empty lines
      if (trimmed === '') {
        flushList(i);
        continue;
      }

      // Handle horizontal rules
      if (trimmed === '---') {
        flushList(i);
        elements.push(<hr key={i} className="my-6 border-[#2f2f2f]" />);
        continue;
      }

      // Handle Headings
      if (trimmed.startsWith('# ')) {
        flushList(i);
        elements.push(
          <h1 key={i} className="text-xl font-bold text-white mt-6 mb-3 first:mt-0 tracking-tight">
            {parseInline(trimmed.substring(2))}
          </h1>
        );
        continue;
      }
      if (trimmed.startsWith('## ')) {
        flushList(i);
        elements.push(
          <h2 key={i} className="text-lg font-bold text-white mt-5 mb-2.5 tracking-tight border-b border-[#2f2f2f]/30 pb-1.5">
            {parseInline(trimmed.substring(3))}
          </h2>
        );
        continue;
      }
      if (trimmed.startsWith('### ')) {
        flushList(i);
        elements.push(
          <h3 key={i} className="text-base font-bold text-white mt-4 mb-2 tracking-tight">
            {parseInline(trimmed.substring(4))}
          </h3>
        );
        continue;
      }

      // Handle Blockquotes
      if (trimmed.startsWith('> ')) {
        flushList(i);
        elements.push(
          <blockquote key={i} className="border-l-4 border-emerald-500/50 bg-emerald-500/5 pl-4 pr-3 py-3 rounded-r-lg my-4 text-gray-300 italic text-sm leading-relaxed">
            {parseInline(trimmed.substring(2))}
          </blockquote>
        );
        continue;
      }

      // Handle Bullet lists
      if (trimmed.startsWith('* ') || trimmed.startsWith('- ') || trimmed.startsWith('*   ')) {
        if (activeListType !== 'ul') {
          flushList(i);
          activeListType = 'ul';
        }
        const bulletText = trimmed.replace(/^(\*\s*|-\s*)/, '');
        currentListItems.push(
          <li key={`li-${i}`} className="mb-1 last:mb-0 leading-relaxed text-gray-300 text-[14px]">
            {parseInline(bulletText)}
          </li>
        );
        continue;
      }

      // Handle Numbered lists
      if (/^\d+\.\s/.test(trimmed)) {
        if (activeListType !== 'ol') {
          flushList(i);
          activeListType = 'ol';
        }
        const numText = trimmed.replace(/^\d+\.\s*/, '');
        currentListItems.push(
          <li key={`li-${i}`} className="mb-1 last:mb-0 leading-relaxed text-gray-300 text-[14px]">
            {parseInline(numText)}
          </li>
        );
        continue;
      }

      // Default paragraph line
      flushList(i);
      elements.push(
        <p key={i} className="text-gray-300 text-[15px] leading-relaxed mb-3 last:mb-0">
          {parseInline(trimmed)}
        </p>
      );
    }

    // Flush remaining
    flushList('end');
    flushTable('end');
    flushCodeBlock('end');

    return elements;
  };

  // Helper to parse inline styles like **bold** and `code`
  const parseInline = (text: string): React.ReactNode[] => {
    const parts: React.ReactNode[] = [];
    let currentText = text;
    let key = 0;

    // Simple replacement loop for inline elements
    while (currentText.length > 0) {
      const boldIdx = currentText.indexOf('**');
      const codeIdx = currentText.indexOf('`');

      // Find which comes first
      const hasBold = boldIdx !== -1;
      const hasCode = codeIdx !== -1;

      if (!hasBold && !hasCode) {
        parts.push(<span key={key++}>{currentText}</span>);
        break;
      }

      const nextIdx = hasBold && hasCode 
        ? Math.min(boldIdx, codeIdx) 
        : (hasBold ? boldIdx : codeIdx);

      // Add text before the mark
      if (nextIdx > 0) {
        parts.push(<span key={key++}>{currentText.substring(0, nextIdx)}</span>);
        currentText = currentText.substring(nextIdx);
      }

      if (currentText.startsWith('**')) {
        const endBoldIdx = currentText.indexOf('**', 2);
        if (endBoldIdx !== -1) {
          parts.push(
            <strong key={key++} className="font-semibold text-white">
              {currentText.substring(2, endBoldIdx)}
            </strong>
          );
          currentText = currentText.substring(endBoldIdx + 2);
        } else {
          parts.push(<span key={key++}>**</span>);
          currentText = currentText.substring(2);
        }
      } else if (currentText.startsWith('`')) {
        const endCodeIdx = currentText.indexOf('`', 1);
        if (endCodeIdx !== -1) {
          parts.push(
            <code key={key++} className="bg-[#2f2f2f] text-emerald-300 text-xs px-1.5 py-0.5 rounded font-mono border border-[#3f3f46]/40">
              {currentText.substring(1, endCodeIdx)}
            </code>
          );
          currentText = currentText.substring(endCodeIdx + 1);
        } else {
          parts.push(<span key={key++}>`</span>);
          currentText = currentText.substring(1);
        }
      }
    }

    return parts;
  };

  // Helper to render markdown tables
  const renderTable = (tableText: string, blockIdx: string | number) => {
    const lines = tableText.split('\n');
    const headerLine = lines[0];
    const rows = lines.slice(2); // Skip separator line

    const parseRow = (line: string) => {
      return line
        .split('|')
        .map(cell => cell.trim())
        .filter((_, idx, arr) => idx > 0 && idx < arr.length - 1); // remove outer empty elements from splits
    };

    const headers = parseRow(headerLine);

    return (
      <div key={blockIdx} className="overflow-x-auto my-5 rounded-xl border border-[#2f2f2f] bg-[#171717]/60 shadow-md">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#212121] border-b border-[#2f2f2f]">
              {headers.map((h, i) => (
                <th key={i} className="p-3 text-xs font-bold text-white uppercase tracking-wider">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((rowLine, rIdx) => {
              const cells = parseRow(rowLine);
              if (cells.length === 0) return null;
              return (
                <tr 
                  key={rIdx} 
                  className="border-b border-[#2f2f2f]/40 hover:bg-[#212121]/30 transition-colors last:border-b-0"
                >
                  {cells.map((cell, cIdx) => (
                    <td key={cIdx} className="p-3 text-sm text-gray-300 leading-relaxed">
                      {parseInline(cell)}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="w-full py-6 flex gap-4 md:gap-6 px-4 md:px-6">
      {/* AI Assistant Avatar */}
      <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center shrink-0 select-none shadow-sm">
        <Sparkles className="w-4 h-4" />
      </div>
      
      {/* Response Content */}
      <div className="flex-1 space-y-1">
        <div className="text-[11px] font-semibold text-emerald-400 select-none uppercase tracking-wider flex items-center gap-1.5">
          <span>AI Assistant</span>
        </div>
        <div className="prose prose-invert max-w-none">
          {renderContent(content)}
        </div>
      </div>
    </div>
  );
}
