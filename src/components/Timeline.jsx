import React from 'react';
import { motion } from 'framer-motion';
import { TIMELINE_ITEMS } from '../data/timeline';

export default function Timeline() {
  return (
    <section
      id="journey"
      className="relative bg-[#F3F0E8] text-[#101B29] py-24 sm:py-32 border-t border-[#101B29]/12"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="mb-16"
        >
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#26394B]">
            07 · Education &amp; Growth
          </span>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#101B29]">
            Journey So Far.
          </h2>
          <p className="mt-3 max-w-xl text-sm sm:text-base text-[#26394B]">
            From B.Tech Computer Science foundations at DVR &amp; Dr HS MIC College of Technology to
            practical Java and database applications.
          </p>
        </motion.div>

        {/* Vertical Editorial Timeline */}
        <div className="relative pl-6 sm:pl-10 border-l border-[#101B29]/20 space-y-10">
          {TIMELINE_ITEMS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: Math.min(idx * 0.04, 0.2) }}
              className="relative bg-[#FFFFFF]/80 border border-[#101B29]/12 rounded-sm p-6 sm:p-7 shadow-[0_10px_28px_rgba(16,27,41,0.04)]"
            >
              {/* Timeline node marker */}
              <span
                aria-hidden="true"
                className="absolute -left-[31px] sm:-left-[47px] top-7 w-3 h-3 rounded-full bg-[#D1B58A] border-2 border-[#101B29]"
              />

              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#B68F54]">
                  {item.period}
                </span>
                <span className="text-xs font-mono text-[#26394B]/75">
                  0{idx + 1}
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-[26px] font-semibold text-[#101B29]">
                {item.title}
              </h3>
              <p className="text-xs uppercase tracking-[0.14em] text-[#26394B] mt-1">
                {item.subtitle}
              </p>

              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#26394B]">
                {item.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider bg-[#F3F0E8] border border-[#101B29]/15 text-[#101B29] rounded-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
