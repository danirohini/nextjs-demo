"use client";
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ClipboardList,
  Users,
  Microscope,
  Landmark,
  GraduationCap,
  Gavel,
  ArrowUpRight,
} from 'lucide-react';

const m = motion as any;

const items = [
  {
    label: 'Admission',
    icon: ClipboardList,
    href: 'https://www.iiitp.ac.in/page/admission',
    accent: 'from-[#1D4E89] to-[#2d6cb5]',
  },
  {
    label: 'Departments',
    icon: Users,
    href: 'https://www.iiitp.ac.in/page/departments',
    accent: 'from-[#1a3d6e] to-[#1D4E89]',
  },
  {
    label: 'Research',
    icon: Microscope,
    href: 'https://www.iiitp.ac.in/page/research-consultancy4',
    accent: 'from-[#1D4E89] to-[#4378b4]',
  },
  {
    label: 'Campus',
    icon: Landmark,
    href: 'https://www.iiitp.ac.in/page/campus',
    accent: 'from-[#2d6cb5] to-[#1D4E89]',
  },
  {
    label: "Students' Corner",
    icon: GraduationCap,
    href: 'https://www.iiitp.ac.in/page/students',
    accent: 'from-[#1D4E89] to-[#d8b245]',
  },
  {
    label: 'E-Tender',
    icon: Gavel,
    href: 'https://www.iiitp.ac.in/e-tender',
    accent: 'from-[#d8b245] to-[#F2C94C]',
  },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

const cardAnim = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: 'easeOut' },
  },
};

export default function InformationDesk() {
  return (
    <section className="px-6 py-14 max-w-7xl mx-auto">
      {/* Heading */}
      <m.div
        initial={{ opacity: 0, y: -14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
        className="text-center mb-12"
      >
        <m.span
          className="inline-block px-4 py-1.5 mb-4 text-xs font-bold uppercase tracking-[0.2em] text-white bg-[#1D4E89] rounded-full"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', delay: 0.2 }}
        >
          Quick Access
        </m.span>
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
          Information Desk
        </h2>
        <p className="mt-3 text-slate-500 dark:text-slate-400 text-base max-w-lg mx-auto">
          Explore key areas of IIIT Pune — admissions, research, campus life, and more.
        </p>
      </m.div>

      {/* Cards */}
      <m.div
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4"
        style={{ gridAutoRows: '1fr' }}
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-40px' }}
      >
        {items.map(({ label, icon: Icon, href, accent }) => (
          <m.div
            key={label}
            variants={cardAnim}
            whileHover={{ y: -8, transition: { duration: 0.22, ease: 'easeOut' } }}
            className="group"
            style={{ height: '100%' }}
          >
            <Link
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="relative flex flex-col items-center justify-between gap-5 h-full overflow-hidden rounded-2xl
                border border-slate-200 dark:border-slate-700/60
                bg-white dark:bg-slate-800/80
                p-6 text-center
                shadow-sm hover:shadow-2xl hover:shadow-[#1D4E89]/10 dark:hover:shadow-[#1D4E89]/25
                transition-shadow duration-300"
            >
              {/* Animated top accent bar */}
              <div
                className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${accent} scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-400`}
              />

              {/* Arrow indicator */}
              <div className="absolute top-3 right-3 opacity-0 translate-x-1 -translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-200 text-[#1D4E89] dark:text-[#F2C94C]">
                <ArrowUpRight size={15} />
              </div>

              {/* Gradient icon badge */}
              <div
                className={`relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${accent}
                  shadow-lg shadow-[#1D4E89]/20 dark:shadow-[#1D4E89]/40
                  scale-100 group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-[#1D4E89]/30
                  transition-all duration-300`}
              >
                {/* Subtle inner shine */}
                <div className="absolute inset-0 rounded-2xl bg-white/10" />
                <Icon size={28} className="relative text-white drop-shadow" />
              </div>

              {/* Label */}
              <div className="flex flex-col items-center gap-1">
                <span className="text-xs font-bold uppercase tracking-widest text-slate-800 dark:text-slate-100 leading-tight">
                  {label}
                </span>
                {/* Underline that grows on hover */}
                <div
                  className={`h-0.5 w-0 group-hover:w-full bg-gradient-to-r ${accent} rounded-full transition-all duration-300`}
                />
              </div>
            </Link>
          </m.div>
        ))}
      </m.div>
    </section>
  );
}
