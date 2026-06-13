"use client";

import Image from 'next/image';
import directorImage from '../assets/director.jpeg';

type DirectorProfileProps = {
  name?: string;
  title?: string;
  bio?: string;
};

export default function DirectorProfile({
  name = 'Prof. Vineet Kansal',
  title = 'Director',
  bio = 'Prof. Vineet Kansal has assumed charge as the Director of the Indian Institute of Information Technology (IIIT) Pune with effect from the forenoon of April 4, 2026, following his appointment by the Hon\'ble President of India in his capacity as the Visitor of the Institute. The appointment order was issued by the Ministry of Education, Government of India. As Director, Prof. Kansal is committed to strengthening the Institute\'s academic and research ecosystem, fostering innovation, and guiding IIIT Pune and render it',
}: DirectorProfileProps) {
  return (
    <section className="max-w-6xl mx-auto overflow-hidden rounded-3xl bg-white dark:bg-slate-900 shadow-[0_24px_80px_rgba(15,23,42,0.08)] ring-1 ring-slate-200/60 dark:ring-slate-700/50">
      <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-8 p-6 sm:p-8">
        <div className="group relative overflow-hidden rounded-3xl bg-slate-100 dark:bg-slate-800 shadow-inner transition-transform duration-500 hover:-translate-y-2">
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/30 dark:from-slate-800/30 via-white/0 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent" />
          <Image
            src={directorImage}
            alt={`Portrait of ${name}`}
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="flex flex-col justify-between gap-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-600 dark:text-brand-400">Leadership</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              {name}
            </h2>
            <p className="mt-2 text-base font-medium text-slate-600 dark:text-slate-400">
              {title}
            </p>
          </div>

          <blockquote className="relative overflow-hidden rounded-3xl border border-slate-200/80 dark:border-slate-700/50 bg-slate-50 dark:bg-slate-800/60 p-6 text-slate-700 dark:text-slate-300 before:absolute before:top-6 before:left-6 before:text-6xl before:font-extrabold before:text-brand-200 dark:before:text-brand-700 before:content-[open-quote]">
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white/90 dark:from-slate-800/90 via-white/70 dark:via-slate-800/70 to-transparent" />
            <p className="relative text-base leading-8 sm:text-lg">{bio}</p>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
