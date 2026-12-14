import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Instagram, ArrowUpRight, Info } from 'lucide-react';
import { PROFILE } from '../data/profile';

const SOCIAL_CARDS = [
  {
    key: 'github',
    icon: Github,
    data: PROFILE.contact.github,
    floatDelay: 0,
  },
  {
    key: 'linkedin',
    icon: Linkedin,
    data: PROFILE.contact.linkedin,
    floatDelay: 0.35,
  },
  {
    key: 'instagram',
    icon: Instagram,
    data: PROFILE.contact.instagram,
    floatDelay: 0.7,
    optional: true,
  },
];

export default function SocialSection() {
  return (
    <section
      aria-label="Social connections"
      className="relative bg-[#101B29] text-[#F3F0E8] py-24 sm:py-32 border-t border-[#D1B58A]/15 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#D1B58A]">
            08 · Online Presence
          </span>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#FFFFFF] leading-tight">
            Connect on GitHub &amp; LinkedIn.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#B9B4A8]">
            Explore code practice, connect professionally, or add your live profile URLs in{' '}
            <code className="px-1.5 py-0.5 bg-[#26394B]/60 text-[#D1B58A] rounded text-xs">
              src/data/profile.js
            </code>{' '}
            to activate external links.
          </p>
        </motion.div>

        {/* Floating Social Preview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SOCIAL_CARDS.map(({ key, icon: Icon, data, floatDelay, optional }) => {
            const isConfigured = Boolean(data.url);

            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: floatDelay * 0.4 }}
              >
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    duration: 5.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: floatDelay,
                  }}
                  className="h-full rounded-sm border border-[#D1B58A]/25 bg-[#142233]/85 p-7 flex flex-col justify-between shadow-editorial-dark hover:border-[#D1B58A]/60 transition-colors"
                >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-sm border border-[#D1B58A]/35 bg-[#101B29] flex items-center justify-center text-[#D1B58A]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#B9B4A8]">
                      {optional ? 'Optional Profile' : 'Primary Profile'}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-semibold text-[#FFFFFF]">
                    {data.label}
                  </h3>

                  <p className="mt-1.5 text-xs font-mono text-[#D1B58A]/90 break-all">
                    {isConfigured ? data.url : data.handlePlaceholder}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#B9B4A8]">
                    {data.summary}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-[#D1B58A]/15">
                  {isConfigured ? (
                    <a
                      href={data.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between w-full px-4 py-2.5 bg-[#D1B58A] text-[#101B29] hover:bg-[#F3F0E8] text-xs uppercase tracking-[0.16em] font-semibold rounded-sm transition-colors"
                    >
                      <span>Open {data.label}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <div className="flex items-center gap-2 text-xs font-mono text-[#B9B4A8]/85 py-2">
                      <Info className="w-4 h-4 text-[#D1B58A] shrink-0" aria-hidden="true" />
                      <span>Profile URL pending — configurable placeholder</span>
                    </div>
                  )}
                </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
