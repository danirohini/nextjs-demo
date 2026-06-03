"use client";
import React from 'react';
import { motion } from 'framer-motion';

const Motion: any = motion;

export default function AnimatedBanner() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  const floatingVariants = {
    animate: {
      y: [0, -20, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  };

  return (
    <div className="relative w-full overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1A365D] to-[#12264a]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1D4E89]/10 via-[#F2C94C]/10 to-[#12264a]/10" />
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-[#F2C94C]/15 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-[#1D4E89]/15 rounded-full blur-3xl" />
      </div>

      <Motion.div
        className="relative px-6 py-24 sm:py-32 max-w-6xl mx-auto text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <Motion.div
          className="absolute -top-10 -left-10 w-24 h-24 bg-gradient-to-br from-[#1D4E89] to-[#173f6f] rounded-full opacity-30 blur-2xl"
          variants={floatingVariants}
          animate="animate"
        />
        <Motion.div
          className="absolute -bottom-10 -right-10 w-32 h-32 bg-gradient-to-br from-[#F2C94C] to-[#d8b245] rounded-full opacity-20 blur-2xl"
          variants={floatingVariants}
          animate="animate"
          transition={{ delay: 0.5 }}
        />

        <Motion.div variants={itemVariants} className="relative z-10">
          <Motion.span
            className="inline-block px-4 py-2 mb-6 text-sm font-semibold text-white bg-[#1D4E89] rounded-full"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: 'spring' }}
          >
            ✨ Welcome to Excellence
          </Motion.span>

          <Motion.h1
            className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight text-white"
            variants={itemVariants}
          >
            Transform Your Future
          </Motion.h1>

          <Motion.p
            className="mt-6 text-lg sm:text-xl text-brand-200 max-w-2xl mx-auto leading-relaxed"
            variants={itemVariants}
          >
            Discover a world of opportunities, innovation, and excellence. Join our community of learners and leaders.
          </Motion.p>

          <Motion.div
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
            variants={itemVariants}
          >
            <Motion.button
              className="px-8 py-3 bg-[#1D4E89] hover:bg-[#173f6f] text-white font-semibold rounded-lg hover:shadow-lg transition-shadow"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Get Started
            </Motion.button>
            <Motion.button
              className="px-8 py-3 border-2 border-[#1D4E89] text-[#1D4E89] font-semibold rounded-lg hover:bg-[#1D4E89]/10 transition-colors"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Learn More
            </Motion.button>
          </Motion.div>
        </Motion.div>

        <Motion.div
          className="mt-16 pt-12 border-t border-gray-400/30 grid grid-cols-3 gap-6 sm:gap-8"
          variants={containerVariants}
        >
          {[
            { number: '50+', label: 'Programs' },
            { number: '10K+', label: 'Students' },
            { number: '95%', label: 'Success Rate' },
          ].map((stat, index) => (
            <Motion.div key={index} variants={itemVariants}>
              <Motion.p
                className="text-3xl sm:text-4xl font-bold text-[#F2C94C]"
                initial={{ count: 0 }}
              >
                {stat.number}
              </Motion.p>
              <p className="mt-2 text-sm text-gray-300">{stat.label}</p>
            </Motion.div>
          ))}
        </Motion.div>
      </Motion.div>
    </div>
  );
}
