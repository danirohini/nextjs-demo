"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import { motion as framerMotion } from 'framer-motion';
const motion: any = framerMotion;
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { Testimonial } from '../lib/sanity.type';

type DisplayTestimonial = Testimonial & {
  content?: string;
  photoUrl?: string;
};

interface TestimonialsProps {
  testimonials: DisplayTestimonial[];
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  const paginate = (newDirection: number) => {
    if (testimonials.length <= 1) return;
    setDirection(newDirection);
    setCurrentIndex((prev) => (prev + newDirection + testimonials.length) % testimonials.length);
  };

  const visibleTestimonials = testimonials.length
    ? Array.from({ length: Math.min(3, testimonials.length) }, (_, offset) =>
        testimonials[(currentIndex + offset) % testimonials.length]
      )
    : [];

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
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section className="relative w-full py-5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6" style={{ overflowX: 'clip' }}>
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
            ⭐ Student Stories
          </motion.span>

          <motion.h2
            className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mt-4 mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            What Our Students Say
          </motion.h2>

          <motion.p
            className="text-slate-600 dark:text-slate-300 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Hear from our amazing students and alumni about their transformative journey at IIIT
          </motion.p>
        </motion.div>

        <div className="relative">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            {visibleTestimonials.map((testimonial, index) => {
              const stars = Array.from({ length: testimonial.rating ?? 0 });
              const text = testimonial.testimonialText ?? testimonial.content ?? '';
              const role = testimonial.designation ?? testimonial.department ?? testimonial.company ?? 'Student';
              const displayName = testimonial.name ?? 'Anonymous';

              return (
                <motion.div
                  key={`${testimonial._id}-${currentIndex}-${index}`}
                  variants={itemVariants}
                  whileHover={{ y: -8 }}
                  className="group"
                >
                <div className="h-full bg-gradient-to-br from-[#1D4E89]/10 to-[#1D4E89]/5 border border-[#1D4E89]/20 rounded-2xl p-8 backdrop-blur-sm hover:border-[#1D4E89]/40 transition-all duration-300">
                  <motion.div
                    className="flex gap-1 mb-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    {stars.map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.5 + i * 0.1, type: 'spring' }}
                      >
                        <Star size={18} className="fill-[#F2C94C] text-[#F2C94C]" />
                      </motion.div>
                    ))}
                  </motion.div>

                  <motion.div
                    className="text-4xl mb-4 text-[#F2C94C] opacity-30"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring' }}
                  >
                    "
                  </motion.div>

                  <motion.p
                    className="text-slate-300 mb-6 leading-relaxed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                  >
                    {text}
                  </motion.p>

                  <motion.div
                    className="w-12 h-1 bg-gradient-to-r from-[#F2C94C] to-transparent mb-6"
                    initial={{ width: 0 }}
                    animate={{ width: 48 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                  />

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.5 }}
                  >
                    <div className="flex items-center gap-4">
                      {testimonial.photoUrl ? (
                        <Image
                          src={testimonial.photoUrl}
                          alt={displayName}
                          width={56}
                          height={56}
                          className="h-14 w-14 rounded-full object-cover border border-white/20"
                        />
                      ) : (
                        <div className="h-14 w-14 rounded-full bg-[#1D4E89] text-white text-xl grid place-items-center">
                          🎓
                        </div>
                      )}
                      <div>
                        <p className="text-[#1D4E89] font-semibold">{displayName}</p>
                        <p className="text-gray-400 text-sm">{role}</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
          </motion.div>

          {testimonials.length === 0 && (
            <div className="py-12 text-center text-slate-500 dark:text-slate-400">
              No testimonials available yet.
            </div>
          )}

          {testimonials.length > 1 && (
            <>
              <motion.button
                onClick={() => paginate(-1)}
                className="absolute -left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-[#1D4E89] hover:bg-[#173f6f] text-white transition-all hidden lg:flex items-center justify-center shadow-lg"
                whileHover={{ scale: 1.1, x: -4 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={24} />
              </motion.button>

              <motion.button
                onClick={() => paginate(1)}
                className="absolute -right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-[#1D4E89] hover:bg-[#173f6f] text-white transition-all hidden lg:flex items-center justify-center shadow-lg"
                whileHover={{ scale: 1.1, x: 4 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Next testimonial"
              >
                <ChevronRight size={24} />
              </motion.button>
            </>
          )}
        </div>

        {testimonials.length > 1 && (
          <motion.div
            className="flex justify-center gap-2 mt-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                className={`transition-all ${
                  index === currentIndex
                    ? 'bg-[#1D4E89] w-8'
                    : 'bg-slate-300 dark:bg-white/20 hover:bg-white/40 w-3'
                } h-3 rounded-full`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </motion.div>
        )}

       {/*  <motion.div
          className="mt-8 text-center"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <p className="text-gray-400 text-sm">Scroll to see more testimonials</p>
        </motion.div> */}
      </div>
    </section>
  );
}
