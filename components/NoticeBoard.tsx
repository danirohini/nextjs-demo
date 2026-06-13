"use client";
import { useState } from 'react';
import { Calendar, ArrowRight, FileText, Briefcase, Bell, Gavel } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const m = motion as any;
const AP = AnimatePresence as any;

type Tab = 'all' | 'tender' | 'recruitment' | 'circular';

const tabs: { id: Tab; label: string; icon: typeof FileText }[] = [
  { id: 'all',         label: 'All Notices',   icon: FileText  },
  { id: 'tender',      label: 'Tenders',        icon: Gavel     },
  { id: 'recruitment', label: 'Recruitments',   icon: Briefcase },
  { id: 'circular',    label: 'Circulars',      icon: Bell      },
];

type Notice = {
  id: number;
  title: string;
  date: string;
  category: Tab;
  isNew: boolean;
  href: string;
};

const notices: Notice[] = [
  { id: 1,  title: 'Recruitment for Assistant Professor (Computer Science & Engineering)',   date: 'Jun 12, 2026', category: 'recruitment', isNew: true,  href: 'https://www.iiitp.ac.in' },
  { id: 2,  title: 'e-Tender: Supply and Installation of Networking Equipment — Phase III',  date: 'Jun 11, 2026', category: 'tender',      isNew: true,  href: 'https://www.iiitp.ac.in' },
  { id: 3,  title: 'Academic Calendar for Odd Semester 2026–27',                            date: 'Jun 10, 2026', category: 'circular',    isNew: true,  href: 'https://www.iiitp.ac.in' },
  { id: 4,  title: 'Corrigendum: Assistant Registrar Recruitment Notification',              date: 'Jun 08, 2026', category: 'recruitment', isNew: false, href: 'https://www.iiitp.ac.in' },
  { id: 5,  title: 'Tender for Annual Maintenance Contract — CCTV Surveillance System',     date: 'Jun 07, 2026', category: 'tender',      isNew: false, href: 'https://www.iiitp.ac.in' },
  { id: 6,  title: 'Ph.D. Admissions Open for 2026 — Application Window Now Live',          date: 'Jun 06, 2026', category: 'circular',    isNew: false, href: 'https://www.iiitp.ac.in' },
  { id: 7,  title: 'Recruitment Notification for Non-Teaching Staff Posts',                 date: 'Jun 04, 2026', category: 'recruitment', isNew: false, href: 'https://www.iiitp.ac.in' },
  { id: 8,  title: 'Quotation Invited: Annual Library Book Purchase 2026–27',               date: 'Jun 02, 2026', category: 'tender',      isNew: false, href: 'https://www.iiitp.ac.in' },
  { id: 9,  title: 'Examination Schedule — End Semester Examination, June 2026',            date: 'May 30, 2026', category: 'circular',    isNew: false, href: 'https://www.iiitp.ac.in' },
  { id: 10, title: 'Walk-in Interview: Project Associate Position (SERB Funded Project)',   date: 'May 28, 2026', category: 'recruitment', isNew: false, href: 'https://www.iiitp.ac.in' },
];

const categoryIcon: Record<Tab, typeof FileText> = {
  all:         FileText,
  tender:      Gavel,
  recruitment: Briefcase,
  circular:    Bell,
};
const categoryColor: Record<string, string> = {
  tender:      'bg-amber-500/15 text-amber-600 dark:text-amber-400',
  recruitment: 'bg-blue-500/15 text-blue-600 dark:text-blue-400',
  circular:    'bg-purple-500/15 text-purple-600 dark:text-purple-400',
};

export default function NoticeBoard() {
  const [active, setActive] = useState<Tab>('all');

  const filtered = active === 'all' ? notices : notices.filter((n) => n.category === active);

  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex flex-col lg:flex-row gap-10">

          {/* Left: heading + tabs */}
          <div className="lg:w-64 shrink-0">
            <m.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-[#1D4E89] dark:text-[#F2C94C] mb-1">
                Stay Updated
              </p>
              <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2">
                Notice Board
              </h2>
              <div className="h-1 w-12 rounded-full bg-[#F2C94C] mb-8" />
            </m.div>

            <nav className="flex flex-row flex-wrap gap-2 lg:flex-col lg:gap-1">
              {tabs.map(({ id, label, icon: Icon }) => {
                const count = id === 'all' ? notices.length : notices.filter((n) => n.category === id).length;
                const isActive = active === id;
                return (
                  <button
                    key={id}
                    onClick={() => setActive(id)}
                    className={`flex items-center justify-between gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200 w-full
                      ${isActive
                        ? 'bg-[#1D4E89] text-white shadow-md shadow-[#1D4E89]/25'
                        : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
                      }`}
                  >
                    <span className="flex items-center gap-2">
                      <Icon size={14} />
                      {label}
                    </span>
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${isActive ? 'bg-white/20 text-white' : 'bg-[#1D4E89]/10 text-[#1D4E89] dark:bg-[#F2C94C]/10 dark:text-[#F2C94C]'}`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right: notices list */}
          <div className="flex-1 min-w-0">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 overflow-hidden shadow-sm">
              <AP mode="wait">
                <m.ul
                  key={active}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="divide-y divide-slate-100 dark:divide-slate-800"
                >
                  {filtered.map((notice) => {
                    const CatIcon = categoryIcon[notice.category];
                    return (
                      <li key={notice.id}>
                        <a
                          href={notice.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-start gap-4 px-5 py-4 transition-colors hover:bg-slate-50 dark:hover:bg-slate-900"
                        >
                          {/* Icon */}
                          <div className={`mt-0.5 shrink-0 flex h-8 w-8 items-center justify-center rounded-lg ${categoryColor[notice.category]}`}>
                            <CatIcon size={14} />
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2 mb-0.5">
                              {notice.isNew && (
                                <span className="rounded-full bg-red-500 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white animate-pulse">
                                  New
                                </span>
                              )}
                              <span className="text-[11px] font-medium capitalize text-slate-400 dark:text-slate-500">
                                {notice.category}
                              </span>
                            </div>
                            <p className="text-sm font-medium text-slate-800 dark:text-slate-200 group-hover:text-[#1D4E89] dark:group-hover:text-[#F2C94C] transition-colors line-clamp-2 leading-snug">
                              {notice.title}
                            </p>
                            <p className="mt-1 flex items-center gap-1 text-[11px] text-slate-400 dark:text-slate-500">
                              <Calendar size={10} />
                              {notice.date}
                            </p>
                          </div>

                          <ArrowRight
                            size={16}
                            className="shrink-0 mt-1 text-slate-300 dark:text-slate-600 group-hover:text-[#1D4E89] dark:group-hover:text-[#F2C94C] transition-colors translate-x-0 group-hover:translate-x-1 duration-200"
                          />
                        </a>
                      </li>
                    );
                  })}
                </m.ul>
              </AP>

              {/* Footer */}
              <div className="border-t border-slate-100 dark:border-slate-800 px-5 py-3 flex justify-between items-center bg-slate-50/50 dark:bg-slate-900/50">
                <p className="text-xs text-slate-400 dark:text-slate-500">
                  Showing {filtered.length} notice{filtered.length !== 1 ? 's' : ''}
                </p>
                <a
                  href="https://www.iiitp.ac.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4E89] dark:text-[#F2C94C] hover:underline"
                >
                  View All <ArrowRight size={11} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
