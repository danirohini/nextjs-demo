"use client";
import { Calendar, Clock, MapPin, ArrowRight, Tag } from 'lucide-react';
import { motion } from 'framer-motion';

const m = motion as any;

type Category = 'Workshop' | 'Seminar' | 'Cultural' | 'Sports' | 'Conference' | 'Recruitment';
const categoryColors: Record<Category, string> = {
  Workshop:    'bg-blue-500/15 text-blue-300 border-blue-500/30',
  Seminar:     'bg-purple-500/15 text-purple-300 border-purple-500/30',
  Cultural:    'bg-pink-500/15 text-pink-300 border-pink-500/30',
  Sports:      'bg-green-500/15 text-green-300 border-green-500/30',
  Conference:  'bg-amber-500/15 text-amber-300 border-amber-500/30',
  Recruitment: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
};

const events = [
  {
    id: 1,
    title: 'Faculty Development Program on Generative AI & LLMs',
    day: '18', month: 'Jun',
    time: '10:00 AM', venue: 'Main Auditorium',
    category: 'Workshop' as Category,
    highlight: true,
  },
  {
    id: 2,
    title: 'Guest Lecture: Cybersecurity in the Age of Cloud Computing',
    day: '22', month: 'Jun',
    time: '2:30 PM', venue: 'Seminar Hall A',
    category: 'Seminar' as Category,
    highlight: false,
  },
  {
    id: 3,
    title: 'Annual Tech Fest — Technotsav 2026',
    day: '05', month: 'Jul',
    time: '9:00 AM', venue: 'Sports Ground & Labs',
    category: 'Cultural' as Category,
    highlight: false,
  },
  {
    id: 4,
    title: 'IEEE International Conference on Intelligent Systems',
    day: '12', month: 'Jul',
    time: '10:00 AM', venue: 'Conference Centre',
    category: 'Conference' as Category,
    highlight: false,
  },
  {
    id: 5,
    title: 'Campus Placement Drive — Infosys & TCS',
    day: '19', month: 'Jul',
    time: '8:30 AM', venue: 'Placement Cell',
    category: 'Recruitment' as Category,
    highlight: false,
  },
  {
    id: 6,
    title: 'Inter-Institute Volleyball Tournament',
    day: '26', month: 'Jul',
    time: '4:00 PM', venue: 'Sports Complex',
    category: 'Sports' as Category,
    highlight: false,
  },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};
const card = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};

export default function UpcomingEvents() {
  return (
    <section className="py-20 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <m.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#1D4E89] dark:text-[#F2C94C] mb-1">
              What&apos;s Happening
            </p>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
              Upcoming Events
            </h2>
            <div className="mt-2 h-1 w-12 rounded-full bg-[#F2C94C]" />
          </div>
          <a
            href="https://www.iiitp.ac.in"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 sm:mt-0 inline-flex items-center gap-1.5 text-sm font-medium text-[#1D4E89] dark:text-[#F2C94C] hover:underline"
          >
            View all events <ArrowRight size={14} />
          </a>
        </m.div>

        {/* Cards */}
        <m.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {events.map((ev) => (
            <m.article
              key={ev.id}
              variants={card}
              className={`group relative flex gap-4 rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl
                ${ev.highlight
                  ? 'border-[#1D4E89]/40 bg-gradient-to-br from-[#1D4E89]/10 to-[#1D4E89]/5 hover:shadow-[#1D4E89]/10'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:shadow-slate-200/60 dark:hover:shadow-slate-900/60'
                }`}
            >
              {ev.highlight && (
                <span className="absolute top-3 right-3 rounded-full bg-[#F2C94C] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0c1e38]">
                  Featured
                </span>
              )}

              {/* Date badge */}
              <div className="shrink-0 flex flex-col items-center justify-center rounded-xl bg-[#1D4E89] text-white w-14 h-14 shadow-md shadow-[#1D4E89]/30">
                <span className="text-xl font-extrabold leading-none">{ev.day}</span>
                <span className="text-[10px] font-semibold uppercase tracking-wide opacity-80">{ev.month}</span>
              </div>

              <div className="flex-1 min-w-0">
                <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${categoryColors[ev.category]}`}>
                  <Tag size={9} />
                  {ev.category}
                </span>
                <h3 className="mt-1.5 text-sm font-semibold leading-snug text-slate-900 dark:text-white line-clamp-2 group-hover:text-[#1D4E89] dark:group-hover:text-[#F2C94C] transition-colors">
                  {ev.title}
                </h3>
                <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1">
                    <Clock size={10} className="text-[#1D4E89] dark:text-[#F2C94C]" />
                    {ev.time}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin size={10} className="text-[#1D4E89] dark:text-[#F2C94C]" />
                    {ev.venue}
                  </span>
                </div>
              </div>
            </m.article>
          ))}
        </m.div>

      </div>
    </section>
  );
}
