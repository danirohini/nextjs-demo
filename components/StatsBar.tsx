"use client";
import { useEffect, useRef, useState } from 'react';
import { Users, BookOpen, TrendingUp, Award, Lightbulb } from 'lucide-react';
import { motion } from 'framer-motion';

const m = motion as any;

const stats = [
  { icon: Users,      value: 500,  suffix: '+', label: 'Students Enrolled'  },
  { icon: BookOpen,   value: 42,   suffix: '+', label: 'Expert Faculty'      },
  { icon: TrendingUp, value: 95,   suffix: '%', label: 'Placement Rate'      },
  { icon: Award,      value: 50,   suffix: '+', label: 'Research Papers'     },
  { icon: Lightbulb,  value: 15,   suffix: '+', label: 'Patents Filed'       },
];

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const spanRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const duration = 1600;
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          setCount(Math.round(eased * target));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={spanRef}>
      {count}{suffix}
    </span>
  );
}

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function StatsBar() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#0c1e38] via-[#1D4E89] to-[#0c1e38] py-14">
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-16 left-1/4 h-56 w-56 rounded-full bg-[#F2C94C]/10 blur-3xl" />
        <div className="absolute -bottom-16 right-1/4 h-56 w-56 rounded-full bg-white/5 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <m.div
          className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {stats.map(({ icon: Icon, value, suffix, label }) => (
            <m.div
              key={label}
              variants={item}
              className="group flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-6 text-center backdrop-blur-sm transition-all duration-300 hover:border-[#F2C94C]/40 hover:bg-white/10"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F2C94C]/15 text-[#F2C94C] transition-transform duration-300 group-hover:scale-110">
                <Icon size={24} />
              </div>
              <p className="text-3xl font-extrabold tracking-tight text-white">
                <CountUp target={value} suffix={suffix} />
              </p>
              <p className="text-xs font-medium uppercase tracking-widest text-slate-300">
                {label}
              </p>
            </m.div>
          ))}
        </m.div>
      </div>
    </section>
  );
}
