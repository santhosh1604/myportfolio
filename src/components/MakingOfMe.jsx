import React from 'react';
import { motion } from 'framer-motion';

export default function MakingOfMe() {
  return (
    <section
      aria-label="The Making of Me"
      className="relative bg-[#101B29] text-[#F3F0E8] py-28 sm:py-40 overflow-hidden border-t border-[#D1B58A]/15"
    >
      {/* Subtle architectural vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(38, 57, 75, 0.34) 0%, rgba(16, 27, 41, 0) 68%)',
        }}
      />

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-3 mb-8"
        >
          <span className="h-[1px] w-10 bg-[#D1B58A]/50" />
          <span className="text-[11px] font-mono uppercase tracking-[0.26em] text-[#D1B58A]">
            Philosophy
          </span>
          <span className="h-[1px] w-10 bg-[#D1B58A]/50" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 28, letterSpacing: '0.12em' }}
          whileInView={{ opacity: 1, y: 0, letterSpacing: '0.06em' }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-wider text-[#FFFFFF] leading-[1.08]"
        >
          THE MAKING OF ME.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.75, delay: 0.18, ease: 'easeOut' }}
          className="mt-8 max-w-2xl mx-auto font-serif italic text-xl sm:text-2xl text-[#D1B58A] leading-relaxed"
        >
          Every line of code begins with curiosity. Every project begins with an idea.
        </motion.p>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, delay: 0.25, ease: 'easeOut' }}
          className="mt-14 mx-auto h-[1px] w-36 bg-gradient-to-r from-transparent via-[#D1B58A]/60 to-transparent"
        />
      </div>
    </section>
  );
}
