"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Accessibility, Headphones, Globe, ChevronDown } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import logo from '../assets/logo.png';

const menuItems = [
  {
    label: 'About Us',
    href: '/mentor-institute-coep',
    children: [
      { label: 'ACT(PPP)', href: '/' },
      { label: 'Amendment Act', href: 'https://www.iiitp.ac.in/sites/default/files/2025-10/iiit_ppp_amendment_act.pdf' },
      { label: 'STATUTE', href: 'https://www.iiitp.ac.in/sites/default/files/2024-07/IIIT_Pune_Statute_2017%2022.10.2018.pdf' },
      { label: 'Vision & Mission', href: '/page/vision-mission' },
      { label: 'Director Desk', href: '/page/directordesk' },
      { label: 'Overview', href: '/page/about-institute' },
    ],
  },
  {
    label: 'Administration',
    href: '/board',
    children: [
      { label: 'Chairperson', href: '/page/chairperson' },
      { label: 'Director', href: '/page/director' },
      { label: 'Registrar', href: '/page/registrar' },
      { label: 'Board of Governors', href: '/page/board-governors' },
      { label: 'Finance Committee', href: '/page/finance-committee' },
      { label: 'Senate', href: '/page/senate' },
    ],
  },
  {
    label: 'Academics',
    href: '/',
    children: [
      { label: 'Odd Semester AY 2025-26', href: '/page/odd-semester-ay-2024-25' },
      { label: 'Even Semester AY 2025-26', href: '/page/even-semester-ay-2024-25' },
      { label: 'B.Tech. CSE', href: '/page/btech-cse-new' },
      { label: 'B.Tech. ECE', href: '/page/electronics-and-communication-engineering' },
      { label: 'M.Tech. CSE', href: '/page/mtechcse' },
      { label: 'Ph.D.', href: '/page/phd' },
    ],
  },
  {
    label: 'Research',
    href: '/centres',
    children: [
      { label: 'Centres', href: '/page/research-consultancy4' },
      { label: 'Internship @IIITPune', href: '/page/internship-iiit-pune' },
      { label: 'Funded Projects (Completed)', href: '/page/funded-projects-completed' },
      { label: 'Funded Projects (Ongoing)', href: '/page/funded-projects-ongoing' },
      { label: 'Events', href: '/page/events' },
    ],
  },
  {
    label: 'People',
    href: '/',
    children: [
      { label: 'Faculty', href: '/page/faculty-members' },
      { label: 'Visiting Faculty', href: '/page/visiting-faculty' },
      { label: 'Regular Staff', href: '/page/regular-non-teaching-staff' },
      { label: 'Contract Staff', href: '/page/non-teaching-staff-0' },
      { label: 'Alumni', href: '/page/alumni-0' },
    ],
  },
  {
    label: 'Life@IIITP',
    href: '/life',
    children: [
      { label: 'Professional Clubs', href: '/page/blueprint' },
      { label: 'E-Cell', href: '/life/professional/e-cell' },
      { label: 'Sports', href: '/page/sports' },
      { label: 'Horizon', href: '/page/horizon' },
      { label: 'SAAZ', href: 'https://saaz-iiitp.vercel.app/' },
    ],
  },
  {
    label: 'Notice',
    href: '/',
    children: [
      { label: 'ANTI-RAGGING COMMITTEE', href: '/page/anti-ragging-committee-arc' },
      { label: 'Late fee notice', href: 'https://www.iiitp.ac.in/sites/default/files/2025-12/Late%20fee%20for%20even%20sem.pdf' },
      { label: 'RTI', href: '/page/right-information' },
    ],
  },
  { label: 'Careers', href: '/careers' },
  { label: 'E-TENDER', href: '/e-tender' },
  { label: 'Placement', href: 'https://placements.iiitp.ac.in/' },
  { label: 'Contact Us', href: '/contact-us' },
  { label: 'Fees', href: '/page/institute-payments' },
  {
    label: 'Library',
    href: '/',
    children: [
      { label: 'Library Website', href: 'https://sites.google.com/iiitp.ac.in/library' },
      { label: 'IRINS', href: 'https://iiitp.irins.org/' },
      { label: 'IDP', href: 'https://idp.iiitp.ac.in/' },
    ],
  },
  { label: 'NIRF', href: '/page/national-institutional-ranking-framework-nirf' },
  { label: 'ACM Chapter', href: '/page/acm-sigchi-iiit-pune' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('EN');
  const mobileMenuId = 'mobile-menu';

  const toggleSubmenu = (label: string) => {
    setActiveSubmenu((current) => (current === label ? null : label));
  };

  return (
    <header className="sticky top-0 z-50 relative border-b border-slate-200 bg-white/95 text-slate-950 shadow-xl shadow-slate-900/5 backdrop-blur-xl h-20 dark:border-brand-700 dark:bg-navy-950 dark:text-slate-100 dark:shadow-brand-950/40">
      <div className="relative mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          aria-controls={mobileMenuId}
          className="inline-flex flex-col h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-950 transition hover:border-slate-900 hover:text-slate-950 dark:border-brand-600 dark:bg-navy-950 dark:text-slate-100 dark:hover:border-brand-100 dark:hover:text-white"
        >
          <span className="block h-0.5 w-6 bg-current" />
          <span className="block h-0.5 w-6 bg-current my-1" />
          <span className="block h-0.5 w-6 bg-current" />
        </button>

        <Link href="/" aria-label="Home" className="flex items-center gap-3 text-base font-semibold text-slate-950 dark:text-slate-100 lg:text-lg">
          <Image src={logo} alt="IIIT logo" width={300} height={250} className="h-auto" />
        </Link>

        <div className="relative flex items-center gap-3">
          <button
            type="button"
            aria-label="Accessibility options"
            title="Accessibility options"
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-950 transition hover:border-slate-900 hover:text-slate-950 dark:border-brand-600 dark:bg-navy-950 dark:text-slate-100 dark:hover:border-brand-100 dark:hover:text-white md:inline-flex"
          >
            <Accessibility size={18} />
          </button>

          <button
            type="button"
            aria-label="Screen reader"
            title="Screen reader"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-950 transition hover:border-slate-900 hover:text-slate-950 dark:border-brand-600 dark:bg-navy-950 dark:text-slate-100 dark:hover:border-brand-100 dark:hover:text-white"
          >
            <Headphones size={18} />
          </button>

          <div className="relative">
            <button
              type="button"
              title="Select language"
              onClick={() => setLanguageOpen((prev) => !prev)}
              aria-expanded={languageOpen}
              aria-haspopup="listbox"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-slate-200 bg-white px-3 text-sm font-medium text-slate-950 transition hover:border-slate-900 hover:text-slate-950 dark:border-brand-600 dark:bg-navy-950 dark:text-slate-100 dark:hover:border-brand-100 dark:hover:text-white"
            >
              <Globe size={16} />
              <span>{selectedLanguage}</span>
              <ChevronDown size={14} />
            </button>

            {languageOpen ? (
              <div className="absolute right-0 z-50 mt-2 w-28 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-brand-700 dark:bg-navy-950">
                {['EN', 'HI', 'UR'].map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => {
                      setSelectedLanguage(lang);
                      setLanguageOpen(false);
                    }}
                    className="w-full px-3 py-2 text-left text-sm text-slate-800 transition hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-brand-700/20"
                  >
                    {lang}
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <ThemeToggle />
        </div>
      </div>

      <div
        id={mobileMenuId}
        aria-hidden={!mobileOpen}
        className={`${mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'} absolute inset-x-0 top-full z-40 border-t border-slate-200 bg-white/95 px-4 py-4 shadow-2xl shadow-black/10 backdrop-blur-2xl transition-opacity duration-300 ease-out dark:border-brand-700 dark:bg-navy-950 dark:shadow-black/40 lg:max-h-[calc(100vh-5rem)] lg:overflow-y-auto`}
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <span className="text-sm font-semibold text-slate-950 dark:text-white">Menu</span>
          <button
            type="button"
            aria-label="Accessibility options"
            title="Accessibility options"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-950 transition hover:border-slate-900 hover:text-slate-950 dark:border-brand-600 dark:bg-navy-950 dark:text-slate-100 dark:hover:border-brand-100 dark:hover:text-white"
          >
            <Accessibility size={18} />
          </button>
          <button
            type="button"
            aria-label="Screen reader"
            title="Screen reader"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-950 transition hover:border-slate-900 hover:text-slate-950 dark:border-brand-600 dark:bg-navy-950 dark:text-slate-100 dark:hover:border-brand-100 dark:hover:text-white"
          >
            <Headphones size={18} />
          </button>
          <div className="relative">
            <button
              type="button"
              title="Select language"
              onClick={() => setLanguageOpen((prev) => !prev)}
              aria-expanded={languageOpen}
              aria-haspopup="listbox"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-slate-200 bg-white px-3 text-sm font-medium text-slate-950 transition hover:border-slate-900 hover:text-slate-950 dark:border-brand-600 dark:bg-navy-950 dark:text-slate-100 dark:hover:border-brand-100 dark:hover:text-white"
            >
              <Globe size={16} />
              <span>{selectedLanguage}</span>
              <ChevronDown size={14} />
            </button>

            {languageOpen ? (
              <div className="absolute right-0 z-50 mt-2 w-28 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-brand-700 dark:bg-navy-950">
                {['EN', 'HI', 'UR'].map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => {
                      setSelectedLanguage(lang);
                      setLanguageOpen(false);
                    }}
                    className="w-full px-3 py-2 text-left text-sm text-slate-800 transition hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-brand-700/20"
                  >
                    {lang}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-950 transition hover:border-slate-900 hover:text-slate-950 dark:border-brand-600 dark:bg-navy-950 dark:text-slate-100 dark:hover:border-brand-100 dark:hover:text-white"
            aria-label="Close menu"
          >
            ×
          </button>
        </div>
        <nav aria-label="Mobile navigation" className="space-y-1">
          {menuItems.map((item) => (
            <div key={item.label} className="space-y-1 rounded-3xl border border-slate-200 bg-white/90 p-3 dark:border-brand-700 dark:bg-navy-950/95">
              <button
                type="button"
                onClick={() => setActiveSubmenu((current) => (current === item.label ? null : item.label))}
                className="flex w-full items-center justify-between rounded-2xl px-4 py-2 text-left text-sm font-medium text-slate-950 transition hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-brand-700/20"
              >
                <span>{item.label}</span>
                {item.children ? <span className="text-xs text-slate-400">{activeSubmenu === item.label ? '▴' : '▾'}</span> : null}
              </button>
              {item.children ? (
                <div
                  className={`space-y-1 pl-4 transition-opacity duration-200 ${
                    activeSubmenu === item.label ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'
                  }`}
                >
                  {item.children.map((child) => (
                    <Link
                      key={child.label}
                      href={child.href}
                      className="block rounded-2xl px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-brand-700/20 dark:hover:text-white"
                      onClick={() => {
                        setMobileOpen(false);
                        setActiveSubmenu(null);
                      }}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </nav>
      </div>
    </header>
  );
}
