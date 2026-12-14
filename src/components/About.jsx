import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function About({ onOpenBook }) {
  return (
    <section
      id="about"
      className="relative bg-[#F3F0E8] text-[#101B29] py-24 sm:py-32 border-t border-[#101B29]/10"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#101B29]/15"
        >
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#26394B]">
              01 · Personal Narrative
            </span>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#101B29]">
              Beyond the Code.
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenBook}
            className="self-start md:self-auto inline-flex items-center gap-2.5 px-5 py-2.5 border border-[#101B29]/30 hover:border-[#101B29] hover:bg-[#101B29] hover:text-[#F3F0E8] text-xs uppercase tracking-[0.16em] font-medium rounded-sm transition-colors duration-300"
          >
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>Read the Digital Book</span>
          </button>
        </motion.div>

        {/* Editorial Two-Column Asymmetric Essay Layout (No generic circular profile card) */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left Pull-Quote & Academic Fact Ledger */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-5 space-y-8"
          >
            <blockquote className="font-serif text-2xl sm:text-3xl leading-snug text-[#101B29] border-l-2 border-[#D1B58A] pl-5">
              &ldquo;Software earns trust when clear thinking shapes every class, query, and edge case.&rdquo;
            </blockquote>

            <div className="border border-[#101B29]/15 bg-[#FFFFFF]/65 p-6 space-y-4">
              <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#26394B]">
                Academic Snapshot
              </div>

              <dl className="space-y-3 text-sm">
                <div className="flex flex-col border-b border-[#101B29]/10 pb-2.5">
                  <dt className="text-[11px] uppercase tracking-[0.14em] text-[#26394B]">Degree</dt>
                  <dd className="font-medium text-[#101B29] mt-0.5">{PROFILE.education.degree}</dd>
                </div>
                <div className="flex flex-col border-b border-[#101B29]/10 pb-2.5">
                  <dt className="text-[11px] uppercase tracking-[0.14em] text-[#26394B]">Institution</dt>
                  <dd className="font-medium text-[#101B29] mt-0.5">{PROFILE.education.college}</dd>
                </div>
                <div className="flex items-baseline justify-between border-b border-[#101B29]/10 pb-2.5">
                  <dt className="text-[11px] uppercase tracking-[0.14em] text-[#26394B]">Aggregate</dt>
                  <dd className="font-serif text-2xl font-semibold text-[#101B29]">
                    {PROFILE.education.aggregate}
                  </dd>
                </div>
                <div className="flex flex-col">
                  <dt className="text-[11px] uppercase tracking-[0.14em] text-[#26394B]">Base</dt>
                  <dd className="font-medium text-[#101B29] mt-0.5">{PROFILE.location}</dd>
                </div>
              </dl>
            </div>
          </motion.div>

          {/* Right Storytelling Columns */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-6 text-base sm:text-[17px] leading-[1.8] text-[#26394B]"
          >
            <p>
              <strong className="font-semibold text-[#101B29]">I&apos;m {PROFILE.name}</strong>, an
              aspiring Java developer and Computer Science and Engineering student from{' '}
              <span className="underline decoration-[#D1B58A] decoration-2 underline-offset-4 text-[#101B29]">
                {PROFILE.location}
              </span>
              . Pursuing my B.Tech at {PROFILE.education.college} with an aggregate of{' '}
              <strong className="font-semibold text-[#101B29]">{PROFILE.education.aggregate}</strong>{' '}
              gave me a disciplined foundation in how software systems think, store data, and scale.
            </p>

            <p>
              I chose computer science out of a genuine fascination with turning abstract logic into
              dependable tools people can actually use. What began as curiosity about how programs
              process everyday decisions grew into a focused interest in{' '}
              <strong className="font-semibold text-[#101B29]">
                Java development, Object-Oriented Programming, and relational databases
              </strong>
              .
            </p>

            <p>
              Java resonates with me because it rewards clarity: well-structured classes, explicit
              contracts, and predictable behavior. Combining Java with{' '}
              <span className="font-medium text-[#101B29]">JDBC, SQL, and MySQL</span> allowed me
              to move beyond isolated console exercises and build record-driven systems such as an
              Employee Management System and a Library Management System, alongside a Python-based
              Voice-Based Digital Payment Simulation.
            </p>

            <p>
              As a learner, I lean on four qualities—being a{' '}
              <strong className="font-semibold text-[#101B29]">
                quick learner, adaptable, optimistic, and a steady problem solver
              </strong>
              . When something breaks or feels unfamiliar, I break the challenge down, test
              assumptions methodically, and keep refining until the solution is clean.
            </p>

            {/* Bold Career Aspiration Callout */}
            <div className="pt-4 border-t border-[#101B29]/15">
              <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#26394B] mb-2">
                Career Aspiration
              </div>
              <p className="font-serif text-xl sm:text-2xl font-medium text-[#101B29] leading-snug">
                {PROFILE.careerGoal}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
