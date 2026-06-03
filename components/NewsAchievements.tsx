"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar } from 'lucide-react';

interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  category: 'news' | 'achievement';
}

interface NewsAchievementsProps {
  items: NewsItem[];
}

export default function NewsAchievements({ items }: NewsAchievementsProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'news' | 'achievement'>('all');

  const filteredItems =
    activeFilter === 'all' ? items : items.filter((item) => item.category === activeFilter);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, x: -20 },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
    exit: { opacity: 0, y: -20, x: 20, transition: { duration: 0.3 } },
  };

  return (
    <section className="relative w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <motion.span
            className="inline-block px-4 py-2 mb-4 text-sm font-semibold text-white bg-[#1D4E89] rounded-full"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', delay: 0.2 }}
          >
            📰 Latest Updates
          </motion.span>

          <motion.h2
            className="text-4xl sm:text-5xl font-bold text-brand-500 dark:text-white mt-4 mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            News & Achievements
          </motion.h2>

          <motion.p
            className="text-slate-700 dark:text-slate-300 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Stay updated with our latest milestones, research breakthroughs, and institutional achievements
          </motion.p>
        </motion.div>

        <motion.div
          className="flex justify-center gap-4 mb-12 flex-wrap"
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          {['all', 'news', 'achievement'].map((filter) => (
            <motion.button
              key={filter}
              onClick={() => setActiveFilter(filter as 'all' | 'news' | 'achievement')}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                activeFilter === filter
                  ? 'bg-[#1D4E89] text-slate-100 shadow-lg'
                  : 'bg-slate-950/30 text-slate-300 hover:bg-slate-900/40 border border-slate-700/40'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {filter === 'all'
                ? 'All'
                : filter === 'news'
                  ? '📰 News'
                  : '🏆 Achievements'}
            </motion.button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                exit="exit"
                whileHover={{ y: -8 }}
                className="group"
              >
                <div className="relative h-full bg-gradient-to-br from-slate-950/30 to-[#1D4E89] border border-[#1D4E89]/20 rounded-2xl p-8 backdrop-blur-sm hover:border-[#1D4E89]/50 transition-all duration-300 overflow-hidden">
                  <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity">
                    <div className="absolute inset-0" />
                  </div>

                  <motion.div
                    className="relative z-10 text-5xl mb-4"
                    initial={{ scale: 0, rotate: -20 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', delay: 0.2, stiffness: 100 }}
                    whileHover={{
                      scale: 1.1,
                      rotate: 10,
                    }}
                  >
                    {item.category === 'achievement' ? '🏆' : '📰'}
                  </motion.div>

                  <motion.div
                    className="relative z-10 mb-3"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                  >
                    <span
                      className={`inline-block px-3 py-1 text-xs font-bold rounded-full ${
                        item.category === 'achievement'
                          ? 'bg-[#F2C94C]/30 text-[#F2C94C]'
                          : 'bg-[#1D4E89]/30 text-[#1D4E89]'
                      }`}
                    >
                      {item.category === 'achievement' ? '🏆 Achievement' : '📰 News'}
                    </span>
                  </motion.div>

                  <motion.h3
                    className="relative z-10 text-xl font-bold text-white mb-3"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.35, duration: 0.5 }}
                  >
                    {item.title}
                  </motion.h3>

                  <motion.p
                    className="relative z-10 text-gray-300 text-sm leading-relaxed mb-4"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                  >
                    {item.excerpt}
                  </motion.p>

                  <motion.div
                    className="relative z-10 w-12 h-1 bg-gradient-to-r from-[#1D4E89] to-transparent mb-4"
                    initial={{ width: 0 }}
                    whileInView={{ width: 48 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.45, duration: 0.5 }}
                  />

                  <motion.div
                    className="relative z-10 flex items-center gap-2 text-gray-400 text-sm"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                  >
                    <Calendar size={16} />
                    <span>{item.date}</span>
                  </motion.div>

                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-[#1D4E89]/0 via-[#F2C94C]/0 to-[#1D4E89]/0 rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300 pointer-events-none"
                    initial={false}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        <motion.div
          className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ staggerChildren: 0.1, delayChildren: 0.4 }}
        >
          {[
            { number: '15+', label: 'Patents Filed' },
            { number: '100%', label: 'Placement Rate' },
            { number: '#5', label: 'National Rank' },
            { number: '50+', label: 'Research Papers' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="bg-gradient-to-br from-[#1D4E89]/20 to-[#1D4E89]/5 border border-[#1D4E89]/20 rounded-xl p-6 text-center backdrop-blur-sm hover:border-[#1D4E89]/50 transition-all"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + 0.5, type: 'spring' }}
              whileHover={{ y: -4 }}
            >
              <motion.p
                className="text-3xl sm:text-4xl font-bold text-[#1D4E89] mb-2"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
              >
                {stat.number}
              </motion.p>
              <p className="text-gray-400 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
