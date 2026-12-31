import React from 'react';
import {
  Languages,
  MessageSquareText,
  BookOpen,
  Bot,
  GraduationCap,
  BookMarked,
} from 'lucide-react';
import { AppTab } from '../types';

interface ShellChromeProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  children: React.ReactNode;
}

const PRIMARY_NAV: { id: AppTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'translate', label: 'Translate', icon: Languages },
  { id: 'practice', label: 'Practice', icon: MessageSquareText },
  { id: 'vocab', label: 'Vocab', icon: BookOpen },
  { id: 'tutor', label: 'Tutor', icon: Bot },
  { id: 'coach', label: 'Coach', icon: GraduationCap },
];

export function ShellChrome({ activeTab, onSelectTab, children }: ShellChromeProps) {
  return (
    <div className="min-h-screen flex flex-col bg-transparent text-ink-light dark:text-ink-dark transition-colors">
      {/* Desktop & Mobile Top Navigation Bar (3 clean zones) */}
      <header className="sticky top-0 z-40 h-16 bg-surface-light/90 dark:bg-surface-dark/90 backdrop-blur border-b border-border-light dark:border-border-dark">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => onSelectTab('translate')}
            className="flex items-center gap-2.5 shrink-0 whitespace-nowrap focus:outline-none group"
          >
            <img
              src="/assets/images/bhasha_ai_icon.png"
              alt="Bhasha AI logo"
              referrerPolicy="no-referrer"
              className="w-8 h-8 rounded-lg object-cover border border-border-light dark:border-border-dark"
            />
            <span className="font-display font-bold text-lg tracking-tight text-ink-light dark:text-ink-dark group-hover:text-bhasha-primary dark:group-hover:text-bhasha-light transition-colors">
              Bhasha AI
            </span>
          </button>

          {/* Zone 2: Desktop Primary Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1"
          >
            {PRIMARY_NAV.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-bhasha-soft dark:bg-bhasha-primary/20 text-bhasha-primary dark:text-bhasha-light'
                      : 'text-muted-light dark:text-muted-dark hover:text-ink-light dark:hover:text-ink-dark hover:bg-canvas-light dark:hover:bg-canvas-dark/60'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <button
            type="button"
            onClick={() => onSelectTab('guide')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeTab === 'guide'
                ? 'bg-bhasha-dark text-white'
                : 'bg-bhasha-primary text-white hover:bg-bhasha-dark'
            }`}
          >
            <BookMarked className="w-4 h-4 shrink-0" />
            <span>Guide</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-24 md:pb-12">
        {children}
      </main>

      {/* Compact Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 h-16 bg-surface-light/95 dark:bg-surface-dark/95 backdrop-blur border-t border-border-light dark:border-border-dark grid grid-cols-5"
      >
        {PRIMARY_NAV.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`flex flex-col items-center justify-center gap-0.5 whitespace-nowrap cursor-pointer transition-colors ${
                active
                  ? 'text-bhasha-primary dark:text-bhasha-light'
                  : 'text-muted-light dark:text-muted-dark'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[11px] font-medium leading-none">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
