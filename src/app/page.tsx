import ChatLayout from '@/components/ChatLayout';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "AI Inspector - ChatGPT Feature Sandbox",
  description: "Evaluate AI-generated responses with AI Inspector. Review missing context, uncertainty, hidden assumptions, reasoning gaps, and verification tasks before taking action.",
};

export default function Home() {
  return (
    <main className="flex-1 w-full h-full flex flex-col overflow-hidden">
      {/* Offscreen H1 for SEO compliance */}
      <h1 className="sr-only">AI Inspector - Interactive ChatGPT Evaluation Feature Prototype</h1>
      <ChatLayout />
    </main>
  );
}
