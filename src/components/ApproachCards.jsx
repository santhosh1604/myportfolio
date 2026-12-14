import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { APPROACH_CARDS } from '../data/profile';

function CardVisual({ id, active }) {
  const accent = active ? '#D1B58A' : '#B9B4A8';
  const lineOpacity = active ? 0.85 : 0.4;

  switch (id) {
    case 'problem-solver':
      return (
        <svg viewBox="0 0 120 72" className="w-full h-16" aria-hidden="true">
          <circle cx="24" cy="36" r="6" fill="none" stroke={accent} strokeWidth="1.4" />
          <circle cx="60" cy="18" r="6" fill="none" stroke={accent} strokeWidth="1.4" />
          <circle cx="60" cy="54" r="6" fill="none" stroke={accent} strokeWidth="1.4" />
          <circle cx="96" cy="36" r="7" fill={active ? '#D1B58A' : 'none'} stroke={accent} strokeWidth="1.5" />
          <line x1="30" y1="33" x2="54" y2="21" stroke={accent} strokeOpacity={lineOpacity} />
          <line x1="30" y1="39" x2="54" y2="51" stroke={accent} strokeOpacity={lineOpacity} />
          <line x1="66" y1="21" x2="89" y2="33" stroke={accent} strokeOpacity={lineOpacity} />
          <line x1="66" y1="51" x2="89" y2="39" stroke={accent} strokeOpacity={lineOpacity} />
        </svg>
      );
    case 'java-developer':
      return (
        <svg viewBox="0 0 120 72" className="w-full h-16" aria-hidden="true">
          <rect x="20" y="14" width="34" height="44" fill="none" stroke={accent} strokeOpacity={lineOpacity} strokeWidth="1.2" />
          <rect x="44" y="22" width="34" height="44" fill="#101B29" stroke={accent} strokeWidth="1.4" />
          <rect x="68" y="10" width="32" height="40" fill="none" stroke={accent} strokeOpacity={lineOpacity} strokeDasharray="3 3" />
          <line x1="52" y1="36" x2="70" y2="36" stroke="#D1B58A" strokeWidth="1.3" />
          <line x1="52" y1="45" x2="66" y2="45" stroke={accent} strokeOpacity={0.5} />
        </svg>
      );
    case 'database-enthusiast':
      return (
        <svg viewBox="0 0 120 72" className="w-full h-16" aria-hidden="true">
          <ellipse cx="60" cy="18" rx="30" ry="8" fill="none" stroke={accent} strokeWidth="1.4" />
          <path d="M30 18 V52 C30 57 90 57 90 52 V18" fill="none" stroke={accent} strokeOpacity={lineOpacity} strokeWidth="1.3" />
          <path d="M30 35 C30 40 90 40 90 35" fill="none" stroke="#D1B58A" strokeOpacity={0.75} strokeWidth="1.2" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 72" className="w-full h-16" aria-hidden="true">
          <polygon points="60,10 92,26 60,42 28,26" fill="none" stroke={accent} strokeWidth="1.4" />
          <polyline points="28,38 60,54 92,38" fill="none" stroke={accent} strokeOpacity={lineOpacity} strokeWidth="1.2" />
          <polyline points="28,48 60,64 92,48" fill="none" stroke="#D1B58A" strokeOpacity={0.65} strokeWidth="1.2" />
        </svg>
      );
  }
}

export default function ApproachCards() {
  const [activeId, setActiveId] = useState(APPROACH_CARDS[0].id);

  return (
    <section
      id="approach"
      className="relative bg-[#101B29] text-[#F3F0E8] py-20 sm:py-28 border-t border-[#D1B58A]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12"
        >
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#D1B58A]">
              02 · Engineering Disciplines
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#FFFFFF]">
              My Approach.
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#B9B4A8]">
            Hover or select any discipline to explore how logic, Java, SQL, and practical builds
            fit together.
          </p>
        </motion.div>

        {/* Four Horizontal Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {APPROACH_CARDS.map((card, index) => {
            const isActive = activeId === card.id;
            return (
              <motion.article
                key={card.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                onMouseEnter={() => setActiveId(card.id)}
                onClick={() => setActiveId(card.id)}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveId(card.id);
                  }
                }}
                aria-pressed={isActive}
                className={`group cursor-pointer rounded-sm border p-6 flex flex-col justify-between transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D1B58A] ${
                  isActive
                    ? 'bg-[#26394B]/55 border-[#D1B58A]/70 -translate-y-1 shadow-[0_18px_40px_rgba(0,0,0,0.35)]'
                    : 'bg-[#142233]/75 border-[#D1B58A]/18 hover:border-[#D1B58A]/45 hover:-translate-y-0.5'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-xs font-mono text-[#D1B58A] tracking-widest">
                      {card.number}
                    </span>
                    <span
                      className={`w-2 h-2 rounded-full transition-colors ${
                        isActive ? 'bg-[#D1B58A]' : 'bg-[#26394B]'
                      }`}
                    />
                  </div>

                  {/* Unique Visual */}
                  <div className="mb-6 py-3 px-2 border border-[#D1B58A]/10 bg-[#101B29]/60 rounded-sm">
                    <CardVisual id={card.id} active={isActive} />
                  </div>

                  <h3 className="font-serif text-2xl font-semibold text-[#FFFFFF] group-hover:text-[#D1B58A] transition-colors">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#B9B4A8]">
                    {card.description}
                  </p>
                  <p
                    className={`mt-3 text-xs leading-relaxed transition-colors ${
                      isActive ? 'text-[#F3F0E8]/90' : 'text-[#B9B4A8]/70'
                    }`}
                  >
                    {card.detail}
                  </p>
                </div>

                {/* Technology Labels */}
                <div className="mt-6 pt-4 border-t border-[#D1B58A]/15 flex flex-wrap gap-1.5">
                  {card.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider border border-[#D1B58A]/25 text-[#D1B58A] bg-[#101B29]/70 rounded-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Closing Motto Line */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-12 text-center font-serif italic text-xl sm:text-2xl text-[#D1B58A]"
        >
          Different skills. One continuous journey.
        </motion.p>
      </div>
    </section>
  );
}
