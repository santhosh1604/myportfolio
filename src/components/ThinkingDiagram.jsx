import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { THINKING_NODES } from '../data/profile';

// Node coordinates along the curved vertical-S SVG path
const NODE_POSITIONS = [
  { x: 96, y: 52 },
  { x: 214, y: 128 },
  { x: 118, y: 222 },
  { x: 226, y: 314 },
  { x: 128, y: 404 },
];

const CURVED_PATH =
  'M 96 52 C 182 64, 232 92, 214 128 C 194 166, 98 182, 118 222 C 138 262, 240 278, 226 314 C 212 350, 148 368, 128 404';

export default function ThinkingDiagram() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeNode = THINKING_NODES[activeIndex];

  // Approximate path progress fraction per node
  const progressFraction = (activeIndex + 0.15) / THINKING_NODES.length;

  return (
    <section
      aria-label="How I Think"
      className="relative bg-[#101B29] text-[#F3F0E8] py-24 sm:py-32 border-t border-[#D1B58A]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#D1B58A]">
            03 · Problem-Solving Process
          </span>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#FFFFFF]">
            How I Think.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#B9B4A8]">
            Understanding problems. Finding solutions. Building better software.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Side: Curved SVG Path & 5 Interactive Nodes */}
          <div className="lg:col-span-5">
            {/* Desktop / Tablet Curved Interactive Diagram */}
            <div className="relative mx-auto max-w-[360px] rounded-sm border border-[#D1B58A]/18 bg-[#142233]/70 p-4 sm:p-6">
              <svg
                viewBox="0 0 320 456"
                className="w-full h-auto overflow-visible"
                role="group"
                aria-label="Five-step thinking process diagram"
              >
                <defs>
                  <filter id="gold-glow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="4.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Base muted curved path */}
                <path
                  d={CURVED_PATH}
                  fill="none"
                  stroke="#26394B"
                  strokeWidth="2.5"
                  strokeDasharray="5 5"
                />

                {/* Animated active gold progress path */}
                <motion.path
                  d={CURVED_PATH}
                  fill="none"
                  stroke="#D1B58A"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0.15 }}
                  animate={{ pathLength: Math.min(1, progressFraction + 0.08) }}
                  transition={{ duration: 0.55, ease: 'easeInOut' }}
                />

                {/* Interactive Nodes */}
                {THINKING_NODES.map((node, idx) => {
                  const pos = NODE_POSITIONS[idx];
                  const isActive = idx === activeIndex;
                  const isCompleted = idx < activeIndex;
                  const labelOnRight = pos.x < 170;

                  return (
                    <g
                      key={node.id}
                      className="cursor-pointer focus:outline-none"
                      tabIndex={0}
                      role="button"
                      aria-label={`${node.step} ${node.label}`}
                      aria-pressed={isActive}
                      onClick={() => setActiveIndex(idx)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveIndex(idx);
                        }
                      }}
                    >
                      {/* Outer pulse halo for active node */}
                      {isActive && (
                        <motion.circle
                          cx={pos.x}
                          cy={pos.y}
                          r="22"
                          fill="#D1B58A"
                          fillOpacity="0.16"
                          animate={{ scale: [1, 1.18, 1], opacity: [0.22, 0.08, 0.22] }}
                          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                        />
                      )}

                      {/* Node circle */}
                      <circle
                        cx={pos.x}
                        cy={pos.y}
                        r={isActive ? 15 : 12}
                        fill={isActive ? '#D1B58A' : isCompleted ? '#26394B' : '#101B29'}
                        stroke="#D1B58A"
                        strokeWidth={isActive ? 2.2 : 1.4}
                        filter={isActive ? 'url(#gold-glow)' : undefined}
                      />

                      <text
                        x={pos.x}
                        y={pos.y + 3.5}
                        textAnchor="middle"
                        fontSize="9.5"
                        fontFamily="monospace"
                        fontWeight="600"
                        fill={isActive ? '#101B29' : '#F3F0E8'}
                      >
                        {node.step}
                      </text>

                      {/* Node Title Label */}
                      <text
                        x={labelOnRight ? pos.x + 24 : pos.x - 24}
                        y={pos.y + 4}
                        textAnchor={labelOnRight ? 'start' : 'end'}
                        fontSize="13.5"
                        fontFamily="Georgia, serif"
                        fontWeight={isActive ? '600' : '400'}
                        fill={isActive ? '#FFFFFF' : '#B9B4A8'}
                      >
                        {node.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Right Side: Interactive Content Panel */}
          <div className="lg:col-span-7">
            {/* Step Selector Pills */}
            <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label="Thinking steps">
              {THINKING_NODES.map((node, idx) => (
                <button
                  key={node.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  onClick={() => setActiveIndex(idx)}
                  className={`px-3.5 py-2 text-xs font-mono uppercase tracking-[0.14em] rounded-sm border transition-all duration-300 ${
                    idx === activeIndex
                      ? 'bg-[#D1B58A] text-[#101B29] border-[#D1B58A] font-semibold'
                      : 'border-[#D1B58A]/25 text-[#B9B4A8] hover:border-[#D1B58A]/60 hover:text-[#F3F0E8]'
                  }`}
                >
                  {node.step} · {node.label}
                </button>
              ))}
            </div>

            <div className="rounded-sm border border-[#D1B58A]/25 bg-[#142233]/85 p-7 sm:p-10 min-h-[340px] flex flex-col justify-between shadow-editorial-dark">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeNode.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.32, ease: 'easeOut' }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between border-b border-[#D1B58A]/15 pb-4">
                    <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#D1B58A]">
                      Stage {activeNode.step} — {activeNode.label}
                    </span>
                    <span className="text-xs font-mono text-[#B9B4A8]">
                      {activeIndex + 1} / {THINKING_NODES.length}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FFFFFF] leading-snug">
                      {activeNode.heading}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#B9B4A8]">
                      {activeNode.description}
                    </p>
                  </div>

                  <ul className="space-y-2.5">
                    {activeNode.details.map((detail, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-[#F3F0E8]/90">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#D1B58A] shrink-0" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="p-4 bg-[#101B29] border-l-2 border-[#D1B58A] text-xs sm:text-sm font-mono text-[#D1B58A]/95">
                    {activeNode.javaContext}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
