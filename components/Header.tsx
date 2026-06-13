"use client";
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Accessibility, Headphones, Globe, ChevronDown, Search, X } from 'lucide-react';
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

const iconBtnClass =
  'inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1D4E89]/30 bg-[#1D4E89]/10 text-[#1D4E89] transition hover:bg-[#1D4E89]/20 hover:border-[#1D4E89]/50 dark:border-[#1D4E89]/40 dark:bg-[#1D4E89]/20 dark:text-white dark:hover:bg-[#1D4E89]/30 dark:hover:border-white/20';

type FontSize = 'small' | 'normal' | 'large';

const fontSizeOptions: { key: FontSize; label: string; size: string }[] = [
  { key: 'small',  label: 'A-', size: '87.5%'  },
  { key: 'normal', label: 'A',  size: '100%'   },
  { key: 'large',  label: 'A+', size: '112.5%' },
];

function AccessibilityDropdown({ size, onChange }: { size: FontSize; onChange: (s: FontSize) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        aria-label="Accessibility options"
        aria-expanded={open}
        aria-haspopup="listbox"
        title="Accessibility options"
        className={iconBtnClass}
      >
        <Accessibility size={18} />
      </button>
      {open && (
        <div className="absolute left-0 z-50 mt-2 overflow-hidden rounded-2xl border border-[#1D4E89]/20 bg-white shadow-xl dark:border-[#1D4E89]/30 dark:bg-slate-900">
          {fontSizeOptions.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              onClick={() => { onChange(key); setOpen(false); }}
              aria-pressed={size === key}
              className={`flex w-full items-center gap-2 px-4 py-2 font-bold transition ${
                key === 'small' ? 'text-xs' : key === 'normal' ? 'text-sm' : 'text-base'
              } ${
                size === key
                  ? 'bg-[#1D4E89] text-white'
                  : 'text-slate-800 hover:bg-[#1D4E89]/10 hover:text-[#1D4E89] dark:text-slate-200 dark:hover:bg-[#1D4E89]/20 dark:hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function LangDropdown({
  open,
  onToggle,
  selected,
  onSelect,
}: {
  open: boolean;
  onToggle: () => void;
  selected: string;
  onSelect: (lang: string) => void;
}) {
  return (
    <div className="relative">
      <button
        type="button"
        title="Select language"
        onClick={onToggle}
        aria-expanded={open}
        aria-haspopup="listbox"
        className="inline-flex h-10 items-center gap-2 rounded-full border border-[#1D4E89]/30 bg-[#1D4E89]/10 px-3 text-sm font-medium text-[#1D4E89] transition hover:bg-[#1D4E89]/20 hover:border-[#1D4E89]/50 dark:border-[#1D4E89]/40 dark:bg-[#1D4E89]/20 dark:text-white dark:hover:bg-[#1D4E89]/30"
      >
        <Globe size={16} />
        <span>{selected}</span>
        <ChevronDown size={14} />
      </button>
      {open && (
        <div className="absolute right-0 z-50 mt-2 w-28 overflow-hidden rounded-2xl border border-[#1D4E89]/20 bg-white shadow-xl dark:border-[#1D4E89]/30 dark:bg-slate-900">
          {['EN', 'HI', 'UR'].map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => onSelect(lang)}
              className="w-full px-3 py-2 text-left text-sm text-slate-800 transition hover:bg-[#1D4E89]/10 hover:text-[#1D4E89] dark:text-slate-200 dark:hover:bg-[#1D4E89]/20 dark:hover:text-white"
            >
              {lang}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('EN');
  const [fontSize, setFontSize] = useState<FontSize>('normal');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const mobileMenuId = 'mobile-menu';

  useEffect(() => {
    try {
      const stored = localStorage.getItem('fontSize') as FontSize | null;
      if (stored === 'small' || stored === 'normal' || stored === 'large') setFontSize(stored);
    } catch {}
  }, []);

  useEffect(() => {
    const sizeMap: Record<FontSize, string> = { small: '87.5%', normal: '100%', large: '112.5%' };
    document.documentElement.style.fontSize = sizeMap[fontSize];
    try { localStorage.setItem('fontSize', fontSize); } catch {}
  }, [fontSize]);

  const closeMenu = () => { setMobileOpen(false); setActiveSubmenu(null); };
  const closeSearch = () => { setSearchOpen(false); setSearchQuery(''); };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeSearch(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      {/* Backdrop — blocks page content when menu is open */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 dark:bg-black/75"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}

      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white text-slate-950 shadow-xl shadow-slate-900/5 backdrop-blur-xl h-20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:shadow-black/30">
        <div className="relative mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">

          {/* Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            aria-controls={mobileMenuId}
            className={`inline-flex flex-col ${iconBtnClass}`}
          >
            <span className="block h-0.5 w-6 bg-current" />
            <span className="block h-0.5 w-6 bg-current my-1" />
            <span className="block h-0.5 w-6 bg-current" />
          </button>

          {/* Logo */}
          <Link href="/" aria-label="Home" className="flex items-center gap-3 text-base font-semibold text-slate-950 dark:text-slate-100 lg:text-lg">
            <Image src={logo} alt="IIIT logo" width={300} height={250} className="w-auto h-auto" />
          </Link>

          {/* Desktop actions */}
          <div className="relative flex items-center gap-2">
            {/* Expandable search */}
            <div className="flex items-center gap-2">
              {searchOpen ? (
                <div className="flex items-center gap-2 rounded-full border border-[#1D4E89]/40 bg-[#1D4E89]/10 dark:bg-[#1D4E89]/20 px-3 py-2 transition-all duration-300">
                  <Search size={15} className="shrink-0 text-[#1D4E89] dark:text-white" />
                  <input
                    autoFocus
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search…"
                    className="w-44 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none dark:text-white dark:placeholder:text-slate-500"
                  />
                  <button
                    type="button"
                    onClick={closeSearch}
                    aria-label="Close search"
                    className="shrink-0 text-[#1D4E89]/60 hover:text-[#1D4E89] dark:text-white/50 dark:hover:text-white transition-colors"
                  >
                    <X size={15} />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  aria-label="Open search"
                  onClick={() => setSearchOpen(true)}
                  className={iconBtnClass}
                >
                  <Search size={18} />
                </button>
              )}
            </div>

            <AccessibilityDropdown size={fontSize} onChange={setFontSize} />

            <button
              type="button"
              aria-label="Screen reader"
              title="Screen reader"
              className={iconBtnClass}
            >
              <Headphones size={18} />
            </button>

            <LangDropdown
              open={languageOpen}
              onToggle={() => setLanguageOpen((prev) => !prev)}
              selected={selectedLanguage}
              onSelect={(lang) => { setSelectedLanguage(lang); setLanguageOpen(false); }}
            />

            <ThemeToggle />
          </div>
        </div>

        {/* Mobile menu drawer — fully opaque background */}
        <div
          id={mobileMenuId}
          aria-hidden={!mobileOpen}
          className={`${
            mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
          } absolute inset-x-0 top-full z-50 border-t border-slate-200 bg-white px-4 py-4 shadow-2xl transition-opacity duration-300 ease-out dark:border-slate-700 dark:bg-slate-900 lg:max-h-[calc(100vh-5rem)] lg:overflow-y-auto`}
        >
          {/* Mobile toolbar */}
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-950 dark:text-white">Menu</span>
            <button
              type="button"
              onClick={closeMenu}
              className={iconBtnClass}
              aria-label="Close menu"
            >
              ×
            </button>
          </div>

          {/* Nav items */}
          <nav aria-label="Mobile navigation" className="space-y-1">
            {menuItems.map((item) => (
              <div
                key={item.label}
                className="space-y-1 rounded-2xl border border-[#1D4E89]/20 bg-gradient-to-br from-[#1D4E89]/5 to-transparent p-3 dark:border-[#1D4E89]/30 dark:from-[#1D4E89]/20 dark:to-[#1D4E89]/5"
              >
                <button
                  type="button"
                  onClick={() => setActiveSubmenu((cur) => (cur === item.label ? null : item.label))}
                  className="flex w-full items-center justify-between rounded-xl px-4 py-2 text-left text-sm font-medium text-slate-900 transition hover:bg-[#1D4E89]/10 hover:text-[#1D4E89] dark:text-white dark:hover:bg-[#1D4E89]/30"
                >
                  <span>{item.label}</span>
                  {item.children && (
                    <span className="text-xs text-[#1D4E89] dark:text-[#F2C94C]">
                      {activeSubmenu === item.label ? '▴' : '▾'}
                    </span>
                  )}
                </button>
                {item.children && (
                  <div
                    className={`space-y-1 pl-4 transition-opacity duration-200 ${
                      activeSubmenu === item.label ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'
                    }`}
                  >
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        className="block rounded-xl px-4 py-2 text-sm text-slate-600 transition hover:bg-[#1D4E89]/10 hover:text-[#1D4E89] dark:text-slate-300 dark:hover:bg-[#1D4E89]/20 dark:hover:text-white"
                        onClick={closeMenu}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      </header>
    </>
  );
}
