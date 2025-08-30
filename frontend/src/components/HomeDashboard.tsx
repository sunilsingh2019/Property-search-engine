import React from 'react';
import { SparklesIcon } from '@heroicons/react/24/solid';
import { ArrowPathIcon, PaperAirplaneIcon } from '@heroicons/react/24/outline';

const keywordChips = ['Helpdesk', 'Expense tracking', 'Human Resources'];

interface ExploreCard {
  title: string;
  desc: string;
  type: 'Agent template' | 'Managed agent';
  color: string; // tailwind bg color
  icon: JSX.Element;
}

const exploreCards: ExploreCard[] = [
  {
    title: 'Website Q&A',
    desc: 'Instantly answer user questions using the content of your web site or other knowledge.',
    type: 'Agent template',
    color: 'from-orange-400 to-amber-500',
    icon: <SparklesIcon className="h-5 w-5" />
  },
  {
    title: 'Financial Insights',
    desc: 'Provide quick insights from financial documents.',
    type: 'Agent template',
    color: 'from-emerald-400 to-teal-500',
    icon: <SparklesIcon className="h-5 w-5" />
  },
  {
    title: 'Leave Management',
    desc: 'Streamline time-off requests with AI answers.',
    type: 'Managed agent',
    color: 'from-violet-500 to-fuchsia-500',
    icon: <SparklesIcon className="h-5 w-5" />
  },
  {
    title: 'Team Navigator',
    desc: 'Help employees find colleagues using Microsoft Teams.',
    type: 'Agent template',
    color: 'from-indigo-400 to-sky-500',
    icon: <SparklesIcon className="h-5 w-5" />
  },
  {
    title: 'Wellness Check',
    desc: 'Automated wellness checks for employee morale.',
    type: 'Managed agent',
    color: 'from-pink-500 to-rose-500',
    icon: <SparklesIcon className="h-5 w-5" />
  },
  {
    title: 'Awards and Recognition',
    desc: 'Submit and view recognition nominations.',
    type: 'Managed agent',
    color: 'from-purple-500 to-indigo-500',
    icon: <SparklesIcon className="h-5 w-5" />
  }
];

const learningResources = [
  'Free Copilot Studio Workshop',
  'Getting started with Copilot Studio',
  'Quick start: Create and deploy an agent',
  'Documentation'
];

export const HomeDashboard: React.FC = () => {
  return (
  <div className="space-y-16">
  <section className="hero-curves relative rounded-2xl border border-gray-200/70 px-6 sm:px-10 pt-12 pb-8 shadow-soft overflow-hidden bg-hero-gradient">
        <div className="absolute inset-0 bg-hero-radial opacity-90" />
        <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-white/50" />
        <div className="relative max-w-3xl mx-auto text-center">
          <div className="mx-auto mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white/70 backdrop-blur ring-1 ring-white shadow-card text-brand-600">
            <SparklesIcon className="h-9 w-9" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-gray-800 mb-6">Describe your agent to create it</h1>
          <div className="flex items-center justify-center gap-2 flex-wrap mb-5">
            {keywordChips.map(k => (
              <span key={k} className="px-4 py-1.5 bg-white/90 backdrop-blur rounded-md text-[13px] font-medium text-gray-700 border border-brand-200 shadow-soft hover:border-brand-300 transition">
                {k}
              </span>
            ))}
            <button
              aria-label="Shuffle suggestions"
              className="inline-flex items-center justify-center h-8 w-8 rounded-md border border-gray-300/70 bg-white/80 hover:bg-white shadow-soft text-gray-600 hover:text-gray-800"
            >
              <ArrowPathIcon className="h-4 w-4" />
            </button>
          </div>
          <div className="relative group">
            <textarea
              rows={3}
              placeholder="Use everyday words to describe what your agent should do..."
              className="w-full resize-none rounded-xl border border-gray-300/70 bg-white/95 backdrop-blur px-5 py-5 pr-16 text-sm shadow-inner focus:outline-none focus:ring-2 focus:ring-brand-400 leading-relaxed"
            />
            <button
              className="absolute right-3 bottom-3 h-10 w-10 inline-flex items-center justify-center rounded-lg bg-brand-600 hover:bg-brand-500 text-white shadow-card focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-400"
              aria-label="Create agent"
            >
              <PaperAirplaneIcon className="h-5 w-5 -translate-x-px" />
            </button>
          </div>
          <p className="text-xs text-gray-600 mt-5">This AI-powered feature is in preview. <a className="underline hover:text-gray-700" href="#">See terms</a> and <a className="underline hover:text-gray-700" href="#">supplemental terms</a>.</p>
        </div>
      </section>

  <div className="max-w-7xl mx-auto px-1 sm:px-2 space-y-14">
  <section className="relative">
        <div className="absolute -inset-x-6 -inset-y-4 rounded-3xl bg-gradient-to-b from-white/40 via-white/20 to-transparent pointer-events-none" />
        <h2 className="relative text-lg font-semibold mb-5 flex items-center gap-2">
          Explore agents
          <span className="ml-auto text-sm font-normal text-brand-600 hover:underline cursor-pointer">See more</span>
        </h2>
        <div className="relative grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {exploreCards.map(c => (
            <div
              key={c.title}
              className="group bg-white/90 backdrop-blur rounded-xl border border-gray-200/70 shadow-soft hover:shadow-card transition-shadow overflow-hidden flex flex-col p-5 ring-1 ring-white/60"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className={`relative h-11 w-11 rounded-xl bg-gradient-to-br ${c.color} text-white flex items-center justify-center shadow-card`}>{c.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm leading-tight text-gray-900 truncate">{c.title}</div>
                  <div className="text-[11px] uppercase tracking-wide text-gray-500 font-medium">{c.type}</div>
                </div>
              </div>
              <p className="text-sm text-gray-600 leading-snug flex-1">{c.desc}</p>
              <div className="mt-4">
                <button className="text-xs font-medium text-brand-600 hover:text-brand-500">Open</button>
              </div>
              <div className="absolute inset-0 rounded-xl ring-1 ring-transparent group-hover:ring-brand-300/60 transition" />
            </div>
          ))}
        </div>
  </section>

  <section>
        <h2 className="text-lg font-semibold mb-4">Learning resources</h2>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {learningResources.map(r => (
            <div key={r} className="bg-white rounded-lg border border-gray-200 shadow-sm p-4 text-sm font-medium hover:shadow-card transition">
              {r}
            </div>
          ))}
        </div>
  </section>
  </div>
    </div>
  );
};
