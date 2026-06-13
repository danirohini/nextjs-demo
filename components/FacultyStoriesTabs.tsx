"use client";

import { useState } from 'react';
import DirectorProfile from './DirectorProfile';

type FacultyStory = {
  id: string;
  name: string;
  role: string;
  story: string;
};

const facultyStories: FacultyStory[] = [
  {
    id: '1',
    name: 'Dr. Aarti Sharma',
    role: 'Assistant Professor, Computer Science',
    story:
      'Dr. Sharma leads research on AI-powered healthcare systems and has published groundbreaking work in intelligent imaging diagnostics.',
  },
  {
    id: '2',
    name: 'Dr. Rahul Joshi',
    role: 'Associate Professor, Electronics',
    story:
      'Dr. Joshi is building next-generation communication hardware with an emphasis on sustainable and low-power electronics.',
  },
  {
    id: '3',
    name: 'Dr. Neha Patil',
    role: 'Assistant Professor, Data Science',
    story:
      'Dr. Patil mentors student teams in data-driven social impact projects, applying machine learning to agriculture and energy efficiency.',
  },
];

export default function FacultyStoriesTabs() {
  const [activeTab, setActiveTab] = useState<'director' | 'stories'>('director');

  return (
    <section className="px-6 py-12 max-w-7xl mx-auto">
      <div className="rounded-[2rem] border border-slate-200/70 bg-white/95 shadow-xl shadow-slate-900/5 backdrop-blur-xl dark:border-slate-700/50 dark:bg-slate-950/95">
        <div className="flex flex-col gap-6 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-brand-600 dark:text-brand-400">Featured</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Leadership & Faculty Stories
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">
              Discover our director’s vision and inspiring stories from the IIIT Pune faculty community.
            </p>
          </div>

          <div className="inline-flex rounded-full bg-slate-100 p-1 text-sm shadow-sm dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setActiveTab('director')}
              className={`rounded-full px-4 py-2 transition ${
                activeTab === 'director'
                  ? 'bg-white text-slate-900 shadow-md dark:bg-slate-950 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Director
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('stories')}
              className={`rounded-full px-4 py-2 transition ${
                activeTab === 'stories'
                  ? 'bg-white text-slate-900 shadow-md dark:bg-slate-950 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Faculty Stories
            </button>
          </div>
        </div>

        <div className="border-t border-slate-200/70 dark:border-slate-700/50">
          {activeTab === 'director' ? (
            <div className="p-6 sm:p-8">
              <DirectorProfile />
            </div>
          ) : (
            <div className="p-6 sm:p-8">
              <div className="grid gap-6 lg:grid-cols-3">
                {facultyStories.map((story) => (
                  <div
                    key={story.id}
                    className="rounded-2xl border border-[#1D4E89]/20 bg-gradient-to-br from-[#1D4E89]/20 to-[#1D4E89]/5 p-6 backdrop-blur-sm shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#1D4E89]/50 hover:shadow-md"
                  >
                    <p className="text-base font-semibold text-white">{story.name}</p>
                    <p className="mt-1 text-sm text-[#F2C94C]">{story.role}</p>
                    <p className="mt-4 text-sm leading-7 text-gray-300">{story.story}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
