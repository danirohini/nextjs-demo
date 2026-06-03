"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Slide {
  id: number;
  title: string;
  description: string;
  gradient: string;
  icon: string;
}

export default function CarouselSlider() {
  const slides: Slide[] = [
    {
      id: 1,
      title: 'World-Class Education',
      description: 'Learn from industry experts with decades of experience',
      gradient: 'from-[#1D4E89] via-[#4378b4] to-[#F2C94C]',
      icon: '🎓',
    },
    {
      id: 2,
      title: 'Modern Facilities',
      description: 'State-of-the-art laboratories and learning spaces',
      gradient: 'from-[#173f6f] via-[#4378b4] to-[#1D4E89]',
      icon: '🏛️',
    },
    {
      id: 3,
      title: 'Global Network',
      description: 'Connect with students and professionals worldwide',
      gradient: 'from-[#F2C94C] via-[#d8b245] to-[#1D4E89]',
      icon: '🌍',
    },
    {
      id: 4,
      title: 'Career Ready',
      description: 'Develop skills that employers are looking for',
      gradient: 'from-[#4378b4] via-[#1D4E89] to-[#F2C94C]',
      icon: '💼',
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  useEffect(() => {
    if (!autoplay) return;

    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [autoplay, slides.length]);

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
    setDirection(newDirection);
    setCurrentIndex((prev) => (prev + newDirection + slides.length) % slides.length);
    setAutoplay(false);
    setTimeout(() => setAutoplay(true), 6000);
  };

  return (
    <section className="relative w-full py-8 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        {/* Carousel Container */}
        <div className="relative">
          <div className="overflow-hidden rounded-2xl">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: 'spring', stiffness: 300, damping: 30 },
                  opacity: { duration: 0.5 },
                }}
                className="relative w-full"
              >
                <div
                  className={`relative w-full min-h-[400px] sm:min-h-[500px] bg-gradient-to-br ${slides[currentIndex].gradient} rounded-2xl overflow-hidden`}
                >
                  {/* Background pattern */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(255,255,255,0.1),transparent_50%)]" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_50%,rgba(255,255,255,0.1),transparent_50%)]" />
                  </div>

                  {/* Content */}
                  <motion.div
                    className="relative h-full flex flex-col items-center justify-center px-6 sm:px-12 py-16 text-center"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                  >
                    <motion.div
                      className="text-7xl sm:text-8xl mb-6"
                      initial={{ scale: 0, rotate: -20 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: 0.3, type: 'spring', stiffness: 100 }}
                    >
                      {slides[currentIndex].icon}
                    </motion.div>

                    <motion.h3
                      className="text-4xl sm:text-5xl font-bold text-white mb-4"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4, duration: 0.5 }}
                    >
                      {slides[currentIndex].title}
                    </motion.h3>

                    <motion.p
                      className="text-lg sm:text-xl text-white/90 max-w-2xl"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5, duration: 0.5 }}
                    >
                      {slides[currentIndex].description}
                    </motion.p>

                    <motion.button
                      className="mt-8 px-8 py-3 bg-white text-[#1D4E89] font-bold rounded-lg hover:bg-gray-100 transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.6, duration: 0.5 }}
                    >
                      Learn More
                    </motion.button>
                  </motion.div>

                  {/* Slide counter */}
                  <div className="absolute top-6 right-6 px-4 py-2 bg-white/20 backdrop-blur-md rounded-full text-white font-semibold">
                    {currentIndex + 1} / {slides.length}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-between px-4">
            <motion.button
              onClick={() => paginate(-1)}
              className="pointer-events-auto p-3 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-md transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Previous slide"
            >
              <ChevronLeft size={28} />
            </motion.button>

            <motion.button
              onClick={() => paginate(1)}
              className="pointer-events-auto p-3 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-md transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Next slide"
            >
              <ChevronRight size={28} />
            </motion.button>
          </div>
        </div>

        {/* Dot indicators */}
        <motion.div
          className="flex justify-center gap-3 mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          {slides.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => {
                setDirection(index > currentIndex ? 1 : -1);
                setCurrentIndex(index);
                setAutoplay(false);
                setTimeout(() => setAutoplay(true), 6000);
              }}
              className={`transition-all ${
                index === currentIndex
                  ? 'bg-[#1D4E89] w-8'
                  : 'bg-slate-300 dark:bg-white/30 hover:bg-white/50 w-3'
              } h-3 rounded-full`}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </motion.div>

        {/* Autoplay indicator */}
        <motion.div
          className="mt-6 text-center text-gray-400 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
         {/*  {autoplay && (
            <motion.span
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Autoplay enabled • Click arrow or dots to navigate
            </motion.span>
          )} */}
        </motion.div>
      </div>
    </section>
  );
}
