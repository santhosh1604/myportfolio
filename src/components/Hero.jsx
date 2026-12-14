import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownRight, BookOpen } from 'lucide-react';
import { PROFILE } from '../data/profile';
import HeroBook3D from './HeroBook3D';

export default function Hero({ onOpenBook }) {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen bg-[#101B29] text-[#F3F0E8] pt-28 pb-16 sm:pt-32 sm:pb-24 overflow-hidden flex items-center"
    >
      {/* Subtle editorial grid rules in background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #D1B58A 1px, transparent 1px), linear-gradient(to bottom, #D1B58A 1px, transparent 1px)',
          backgroundSize: '96px 96px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Side */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="inline-flex items-center gap-3 px-3.5 py-1.5 border border-[#D1B58A]/30 bg-[#26394B]/35 rounded-sm"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#D1B58A]" />
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#D1B58A]">
                Aspiring Software Engineer · {PROFILE.location}
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: 'easeOut' }}
            >
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.03] text-[#FFFFFF]">
                I&apos;m {PROFILE.name}.
              </h1>

              <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-serif text-2xl sm:text-3xl text-[#D1B58A] font-medium">
                  {PROFILE.title}
                </span>
                <span className="text-[#B9B4A8]/60 font-serif text-2xl">/</span>
                <div className="relative h-9 min-w-[220px] flex items-center overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={PROFILE.roles[roleIndex]}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -14 }}
                      transition={{ duration: 0.4, ease: 'easeOut' }}
                      className="text-lg sm:text-xl font-light tracking-wide text-[#F3F0E8]/90"
                    >
                      {PROFILE.roles[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: 'easeOut' }}
              className="max-w-xl text-base sm:text-lg leading-relaxed text-[#B9B4A8]"
            >
              {PROFILE.heroDescription}
            </motion.p>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: 'easeOut' }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <button
                type="button"
                onClick={scrollToProjects}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#D1B58A] text-[#101B29] hover:bg-[#F3F0E8] text-xs uppercase tracking-[0.18em] font-semibold rounded-sm transition-colors duration-300"
              >
                <span>View My Work</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenBook}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-[#D1B58A]/50 text-[#F3F0E8] hover:border-[#D1B58A] hover:bg-[#26394B]/45 text-xs uppercase tracking-[0.18em] font-medium rounded-sm transition-all duration-300"
              >
                <BookOpen className="w-4 h-4 text-[#D1B58A]" aria-hidden="true" />
                <span>Beyond the Code</span>
              </button>
            </motion.div>

            {/* Compact Verifiable Statistics Strip */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.32, ease: 'easeOut' }}
              className="pt-6 border-t border-[#D1B58A]/20 grid grid-cols-2 sm:grid-cols-4 gap-5"
            >
              {PROFILE.heroStats.map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <div className="font-serif text-2xl sm:text-[26px] font-semibold text-[#FFFFFF] leading-none">
                    {stat.value}
                  </div>
                  <div className="text-[11px] uppercase tracking-[0.12em] text-[#D1B58A]">
                    {stat.label}
                  </div>
                  <div className="text-[11px] text-[#B9B4A8]/80">{stat.sub}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Side: Interactive 3D Book */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.18, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <HeroBook3D onOpenBook={onOpenBook} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
