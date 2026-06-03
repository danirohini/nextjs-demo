"use client";
import React from 'react';
import { motion } from 'framer-motion';

const m = motion as any;

export default function Hero() {
  return (
    <section className="relative pt-12 pb-8">
      <div className="max-w-4xl mx-auto text-center">
        <m.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">Institute of Information Technology</h1>
        </m.div>
        <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
          <p className="mt-4 text-lg text-muted-foreground">A modern, accessible, and fast website template for an educational institute.</p>
        </m.div>
      </div>
    </section>
  );
}
