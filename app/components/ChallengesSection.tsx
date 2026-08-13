'use client';

import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { animate, motion, AnimatePresence, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const challenges = [
  {
    number: '01',
    title: 'Delayed Documentation',
    description: 'Delayed documentation leads to missed incidents and increased compliance risk.',
    tag: 'High Compliance Risk',
    severity: 90,
    accent: {
      bg: 'bg-rose-50 dark:bg-rose-950/20',
      border: 'border-rose-200 dark:border-rose-800/40',
      hoverBorder: 'hover:border-rose-400',
      iconBg: 'bg-rose-100 dark:bg-rose-900/40',
      iconColor: 'text-rose-600 dark:text-rose-400',
      iconGlow: 'group-hover:shadow-rose-200',
      bar: 'bg-rose-500',
      barTrack: 'bg-rose-100 dark:bg-rose-900/30',
      tag: 'bg-rose-100 text-rose-700 dark:bg-rose-900/50 dark:text-rose-300',
      number: 'text-rose-200 dark:text-rose-900/60',
      dot: 'bg-rose-500',
    },
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="10" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Operational Blind Spots',
    description: 'Important trends remain hidden across audits, care plans, incidents, training, and multiple systems until someone manually pieces them together.',
    tag: 'Limited Visibility',
    severity: 85,
    accent: {
      bg: 'bg-amber-50 dark:bg-amber-950/20',
      border: 'border-amber-200 dark:border-amber-800/40',
      hoverBorder: 'hover:border-amber-400',
      iconBg: 'bg-amber-100 dark:bg-amber-900/40',
      iconColor: 'text-amber-600 dark:text-amber-400',
      iconGlow: 'group-hover:shadow-amber-200',
      bar: 'bg-amber-500',
      barTrack: 'bg-amber-100 dark:bg-amber-900/30',
      tag: 'bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300',
      number: 'text-amber-200 dark:text-amber-900/60',
      dot: 'bg-amber-500',
    },
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8M9.4 5.2A9.5 9.5 0 0112 5c5 0 9 4.5 9 7a11 11 0 01-2.4 3.4M6.2 6.7C3.9 8.2 3 10.4 3 12c0 2.5 4 7 9 7a9.6 9.6 0 004.1-.9" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Audit Lag',
    description: 'Actions are completed — but not always verified, evidenced, and fully closed.',
    tag: 'Evidence Gaps',
    severity: 78,
    accent: {
      bg: 'bg-violet-50 dark:bg-violet-950/20',
      border: 'border-violet-200 dark:border-violet-800/40',
      hoverBorder: 'hover:border-violet-400',
      iconBg: 'bg-violet-100 dark:bg-violet-900/40',
      iconColor: 'text-violet-600 dark:text-violet-400',
      iconGlow: 'group-hover:shadow-violet-200',
      bar: 'bg-violet-500',
      barTrack: 'bg-violet-100 dark:bg-violet-900/30',
      tag: 'bg-violet-100 text-violet-700 dark:bg-violet-900/50 dark:text-violet-300',
      number: 'text-violet-200 dark:text-violet-900/60',
      dot: 'bg-violet-500',
    },
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-5M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-1 8l2 2 4-4" />
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Administrative Burden',
    description: 'Hours are spent reviewing information, chasing updates, and preparing evidence instead of supporting residents and leading teams.',
    tag: 'Time Lost',
    severity: 80,
    accent: {
      bg: 'bg-sky-50 dark:bg-sky-950/20',
      border: 'border-sky-200 dark:border-sky-800/40',
      hoverBorder: 'hover:border-sky-400',
      iconBg: 'bg-sky-100 dark:bg-sky-900/40',
      iconColor: 'text-sky-600 dark:text-sky-400',
      iconGlow: 'group-hover:shadow-sky-200',
      bar: 'bg-sky-500',
      barTrack: 'bg-sky-100 dark:bg-sky-900/30',
      tag: 'bg-sky-100 text-sky-700 dark:bg-sky-900/50 dark:text-sky-300',
      number: 'text-sky-200 dark:text-sky-900/60',
      dot: 'bg-sky-500',
    },
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 2h12M6 22h12M6 2v5a6 6 0 006 6 6 6 0 006-6V2M6 22v-5a6 6 0 016-6 6 6 0 016 6v5" />
      </svg>
    ),
  },
];

function DelayCounter() {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-120px' });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const controls = animate(0, 3, {
      duration: 1.2,
      ease: 'easeOut',
      onUpdate: (latest) => setValue(latest),
    });

    return () => controls.stop();
  }, [inView]);

  return (
    <span ref={ref} aria-label="3 plus hours delay" className="text-4xl md:text-5xl font-bold text-white tracking-tight">
      {Math.round(value)}+
    </span>
  );
}

type Challenge = {
  number: string;
  title: string;
  description: string;
  tag: string;
  severity: number;
  accent: {
    bg: string; border: string; hoverBorder: string; iconBg: string;
    iconColor: string; iconGlow: string; bar: string; barTrack: string;
    tag: string; number: string; dot: string;
  };
  icon: React.ReactNode;
};

function ChallengeCards({ challenges }: { challenges: Challenge[] }) {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <div className="lg:col-span-5 space-y-3">
      {challenges.map((item, index) => {
        const isOpen = expanded === index;
        return (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: index * 0.13 }}
            className={`group relative overflow-hidden rounded-2xl border ${item.accent.border} ${item.accent.bg} shadow-sm transition-all duration-300 touch-lift cursor-pointer ${isOpen ? 'shadow-lg' : 'hover:shadow-md'}`}
            onClick={() => setExpanded(isOpen ? null : index)}
          >
            {/* Number watermark */}
            <span className={`pointer-events-none absolute right-3 top-1 text-6xl font-black ${item.accent.number} select-none leading-none transition-transform duration-300 ${isOpen ? 'scale-110' : ''}`}>
              {item.number}
            </span>

            {/* Header — always visible */}
            <div className="relative flex items-center gap-3 p-4 md:p-5">
              <div className={`relative flex-shrink-0 flex h-11 w-11 items-center justify-center rounded-xl ${item.accent.iconBg} ${item.accent.iconColor} shadow-sm transition-all duration-300 ${isOpen ? 'scale-110 shadow-md' : ''}`}>
                {item.icon}
                {isOpen && (
                  <span className="absolute inset-0 rounded-xl">
                    <span className={`absolute inset-0 rounded-xl border-2 ${item.accent.border} animate-ping opacity-30`} />
                  </span>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <span className={`inline-block mb-1 rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider ${item.accent.tag}`}>
                  {item.tag}
                </span>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug pr-6">{item.title}</h3>
              </div>

              {/* Chevron */}
              <svg
                className={`w-4 h-4 flex-shrink-0 ${item.accent.iconColor} chevron-rotate ${isOpen ? 'open' : ''}`}
                fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </div>

            {/* Expandable body */}
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="body"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-4 md:px-5 pb-4 md:pb-5 pt-0">
                    <div className={`h-px w-full ${item.accent.barTrack} mb-4`} />
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{item.description}</p>

                    {/* Severity bar */}
                    <div className="mt-4">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">CQC Impact Level</span>
                        <span className="text-[10px] font-bold text-slate-500">{item.severity}%</span>
                      </div>
                      <div className={`h-1.5 w-full rounded-full ${item.accent.barTrack}`}>
                        <motion.div
                          className={`h-1.5 rounded-full ${item.accent.bar}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${item.severity}%` }}
                          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.article>
        );
      })}
      <p className="text-xs text-slate-400 dark:text-slate-500 text-center pt-2">Tap each challenge to expand</p>
    </div>
  );
}

export default function ChallengesSection() {
  return (
    <section id="challenges" className="relative overflow-hidden py-12 md:py-16 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-[#cbeeff]/40 dark:bg-[#5ba3c4]/5 blur-3xl" />
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-[#e9dcff]/30 dark:bg-[#5b5bde]/5 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-[#dff6ef]/40 dark:bg-emerald-900/5 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl"
        >
          <p className="inline-flex items-center rounded-full border border-[#d8e9f5] dark:border-white/10 bg-white/80 dark:bg-white/5 px-4 py-2 text-xs font-semibold tracking-wide text-slate-600 dark:text-slate-300">
            Operational bottlenecks
          </p>
          <h2 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-950 dark:text-white leading-[1.1]">
            Real-World <span className="bg-gradient-to-r from-[#5ba3c4] via-[#5b5bde] to-[#d16ba0] bg-clip-text text-transparent">Challenges</span> Care Teams Face
          </h2>
          <p className="mt-5 max-w-3xl text-lg md:text-xl text-slate-600 dark:text-slate-300 leading-relaxed">
            Daily teams work hard, but fragmented workflows create delays, repeated admin, and CQC audit pressure. These are the moments where compliance risk quietly builds.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7 relative overflow-hidden rounded-3xl border border-[#d8e9f5] dark:border-white/10 bg-white dark:bg-slate-800 shadow-[0_20px_60px_rgba(15,23,42,0.08)] dark:shadow-[0_20px_60px_rgba(0,0,0,0.4)] min-h-[420px]"
          >
            <Image
              src="/images/hero/carer-resident-portrait.jpg"
              alt="Care professional with a resident seated in a wheelchair"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-center transition-transform duration-700 hover:scale-105"
              priority={false}
            />
            {/* Multi-layer gradient for depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-slate-900/10" />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/30 via-transparent to-transparent" />

            {/* Bottom stat card */}
            <div className="absolute left-4 right-4 bottom-4 md:left-6 md:right-auto md:w-[340px] rounded-2xl border border-white/10 bg-slate-950/80 p-4 md:p-5 backdrop-blur-xl shadow-2xl card-shine">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-rose-500 live-ping text-rose-500" />
                <p className="text-[9px] uppercase tracking-widest text-slate-400 font-bold">CQC Risk: Documentation Delay</p>
              </div>
              <div className="flex items-end gap-2 text-white mb-2">
                <DelayCounter />
                <span className="pb-1 text-sm font-medium text-slate-300">hours avg. delay</span>
              </div>
              <div className="h-1.5 w-full bg-white/10 rounded-full mb-2">
                <div className="h-1.5 bg-gradient-to-r from-rose-500 to-amber-500 rounded-full" style={{ width: '78%' }} />
              </div>
              <p className="text-[10px] leading-relaxed text-slate-400">When incidents are logged late, visibility drops and CQC evidence gaps widen.</p>
            </div>

            {/* Top-right CQC badge */}
            <div className="absolute right-4 top-4 rounded-xl border border-rose-500/30 bg-slate-950/80 px-3 py-2.5 backdrop-blur-xl shadow-xl text-white animated-border" style={{ '--bg-color': 'rgba(2,6,23,0.8)' } as React.CSSProperties}>
              <p className="text-[8px] uppercase tracking-widest text-slate-400 font-bold">Compliance Risk</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                <p className="text-sm font-bold text-rose-400">High</p>
              </div>
            </div>

            {/* Middle-right floating CQC domain tag */}
            <div className="absolute right-4 top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-2">
              {['Safe', 'Well-Led', 'Responsive'].map((domain, i) => (
                <div key={i} className="bg-slate-950/70 border border-white/10 rounded-lg px-2.5 py-1.5 backdrop-blur-sm">
                  <p className="text-[9px] font-bold text-slate-300">{domain}</p>
                  <div className="h-0.5 bg-[#5ba3c4]/60 rounded-full mt-1" style={{ width: `${[85, 72, 68][i]}%` }} />
                </div>
              ))}
            </div>
          </motion.div>

          <ChallengeCards challenges={challenges} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-10"
        >
          <Link
            href="/#how-it-works"
            className="btn-gradient inline-flex items-center justify-center rounded-xl px-7 py-3.5 text-sm md:text-base font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5ba3c4] focus-visible:ring-offset-2 active:scale-95"
          >
            See How It Works
            <span className="ml-2" aria-hidden="true">→</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
