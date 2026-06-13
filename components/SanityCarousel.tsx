"use client";
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
const m: any = motion;

type Slide = {
  caption?: string;
  image?: { asset?: { _id?: string; url?: string } };
};

export default function SanityCarousel({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!slides || slides.length === 0) return;
    if (paused) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, [slides, paused]);

  if (!slides || slides.length === 0) return null;

  return (
    <div className="max-w-6xl mx-auto px-6 py-8" style={{ overflowX: 'clip' }}>
      <div className="relative">
        <div
          className="overflow-hidden rounded-2xl shadow-lg"
          role="region"
          aria-roledescription="carousel"
          aria-label="Homepage banner carousel"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
        {/* decorative background + silent right-to-left marquee */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-[#102033] to-[#081427]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1D4E89]/10 via-[#F2C94C]/6 to-[#081427]/8" />
          <div className="absolute top-4 left-1/4 w-56 h-56 bg-[#F2C94C]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-6 right-1/4 w-56 h-56 bg-[#1D4E89]/10 rounded-full blur-3xl" />

          <m.div
            className="absolute top-6 left-0 w-[200%] opacity-30 pointer-events-none"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 18, ease: 'linear', repeat: Infinity }}
            aria-hidden
          >
            <div className="w-full flex gap-8 items-center px-6">
              <div className="px-4 py-2 bg-white/6 text-white rounded-md">✨ Welcome to Excellence</div>
              <div className="px-4 py-2 bg-white/6 text-white rounded-md">New programs launching</div>
              <div className="px-4 py-2 bg-white/6 text-white rounded-md">Apply now — limited seats</div>
              <div className="px-4 py-2 bg-white/6 text-white rounded-md">Join our community</div>
            </div>
          </m.div>
        </div>

        {slides.map((s, i) => {
          const url = s?.image?.asset?.url || '';
          return (
            <m.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: i === index ? 1 : 0 }}
              transition={{ duration: 0.8 }}
              className={`absolute inset-0 ${i === index ? 'relative' : 'hidden'}`}
            >
              {url ? (
                <Image
                  src={url}
                  alt={s.caption || `slide-${i}`}
                  width={1600}
                  height={600}
                  className="w-full h-[420px] object-cover"
                  quality={80}
                  priority={i === 0}
                  sizes="(max-width: 768px) 100vw, 1200px"
                />
              ) : (
                <div className="w-full h-[420px] bg-gray-200 flex items-center justify-center">No image</div>
              )}
              {s.caption ? (
                <div className="absolute left-6 bottom-6 bg-black/50 text-white px-4 py-2 rounded-md">{s.caption}</div>
              ) : null}
            </m.div>
          );
        })}

        </div>

        {/* navigation buttons placed outside the image */}
        <m.button
          aria-label="Previous"
          onClick={() => setIndex((i) => (i - 1 + slides.length) % slides.length)}
          className="absolute -left-6 top-1/2 z-20 -translate-y-1/2 p-3 rounded-full bg-[#1D4E89] hover:bg-[#173f6f] text-white transition-all hidden lg:flex items-center justify-center shadow-lg"
          whileHover={{ scale: 1.1, x: -4 }}
          whileTap={{ scale: 0.95 }}
        >
          <ChevronLeft size={24} />
        </m.button>

        <m.button
          aria-label="Next"
          onClick={() => setIndex((i) => (i + 1) % slides.length)}
          className="absolute -right-6 top-1/2 z-20 -translate-y-1/2 p-3 rounded-full bg-[#1D4E89] hover:bg-[#173f6f] text-white transition-all hidden lg:flex items-center justify-center shadow-lg"
          whileHover={{ scale: 1.1, x: 4 }}
          whileTap={{ scale: 0.95 }}
        >
          <ChevronRight size={24} />
        </m.button>
        {/* indicators */}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-4 flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index ? 'true' : undefined}
              className={`w-3 h-3 rounded-full ${i === index ? 'bg-white' : 'bg-white/40'}`}
            />
          ))}
        </div>
        <div className="sr-only" aria-live="polite">
          Slide {index + 1} of {slides.length}
        </div>
      </div>
    </div>
  );
}
