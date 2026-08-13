'use client';

import { useEffect, useRef, useState } from 'react';
import { FileText, FolderOpen, BarChart3, ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react';

const steps = [
  { number: '01', title: 'Staff Log in Under 90 Seconds', desc: 'Structured, timestamped, and CQC-ready — not a blank text box. Every entry maps to Safe, Well-Led, or Responsive domains and cross-references Regulations 9, 12, and 17 automatically.', icon: <FileText className="w-7 h-7 text-white" />, color: 'from-[#5ba3c4] to-[#4a8bad]', cqc: 'Safe · Reg 12' },
  { number: '02', title: 'Data Centralised Instantly', desc: 'No duplicate entry. No chasing paperwork. Everything is organised in one place the moment it is recorded — accessible to the right people, always.', icon: <FolderOpen className="w-7 h-7 text-white" />, color: 'from-[#5b5bde] to-[#3d3d9f]', cqc: 'Well-Led · Reg 17' },
  { number: '03', title: 'Managers See Everything Live', desc: 'Real-time dashboards surface incidents, compliance gaps, and team activity as they happen — mapped to person-centred care under Regulation 9.', icon: <BarChart3 className="w-7 h-7 text-white" />, color: 'from-[#d16ba0] to-[#b14d80]', cqc: 'Responsive · Reg 9' },
  { number: '04', title: 'Always CQC-Ready', desc: 'Evidence is continuously built and organised against Regs 9, 12, and 17. When CQC calls, your team opens a dashboard — not a filing cabinet.', icon: <ShieldCheck className="w-7 h-7 text-white" />, color: 'from-[#7c3aed] to-[#6d28d9]', cqc: 'All Domains' },
];

/**
 * The row is padded (`px-4`), so its first snap point rests at scrollLeft === paddingLeft
 * rather than 0. Measure both that origin and the real card-to-card stride from the DOM
 * instead of assuming, so the arrows disable at the true ends.
 */
function metrics(el: HTMLDivElement) {
  const origin = parseFloat(getComputedStyle(el).paddingLeft) || 0;
  const [a, b] = [el.children[0], el.children[1]] as (HTMLElement | undefined)[];
  const stride =
    a && b
      ? b.getBoundingClientRect().left - a.getBoundingClientRect().left
      : a
        ? a.getBoundingClientRect().width + 16
        : el.clientWidth;
  return { origin, stride: stride || el.clientWidth };
}

export default function HowItWorksSteps() {
  const scroller = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;

    const sync = () => {
      const max = el.scrollWidth - el.clientWidth;
      const { origin, stride } = metrics(el);
      setAtStart(el.scrollLeft <= origin + 8);
      setAtEnd(el.scrollLeft >= max - 8);
      setActive(Math.max(0, Math.min(steps.length - 1, Math.round((el.scrollLeft - origin) / stride))));
    };

    // deferred so the first measurement doesn't run synchronously inside the effect
    const id = requestAnimationFrame(sync);
    el.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    return () => {
      cancelAnimationFrame(id);
      el.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
    };
  }, []);

  const page = (dir: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: dir * metrics(el).stride, behavior: 'smooth' });
  };

  const goTo = (i: number) => {
    const el = scroller.current;
    if (!el) return;
    const { origin, stride } = metrics(el);
    el.scrollTo({ left: origin + i * stride, behavior: 'smooth' });
  };

  const arrow =
    'flex items-center justify-center h-10 w-10 rounded-full border border-slate-200 dark:border-white/15 bg-white/90 dark:bg-slate-800/90 backdrop-blur text-slate-700 dark:text-slate-200 shadow-md transition-all duration-200 hover:border-[#5ba3c4] hover:text-[#5ba3c4] hover:shadow-lg active:scale-95 disabled:opacity-35 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5ba3c4] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900';

  return (
    <div className="relative">
      {/* Arrows — only needed below md, where the row scrolls instead of gridding */}
      <button
        type="button"
        onClick={() => page(-1)}
        disabled={atStart}
        aria-label="Previous step"
        className={`${arrow} md:hidden absolute left-0 top-1/2 -translate-y-1/2 z-20`}
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={() => page(1)}
        disabled={atEnd}
        aria-label="Next step"
        className={`${arrow} md:hidden absolute right-0 top-1/2 -translate-y-1/2 z-20`}
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Mobile: horizontal scroll. Desktop: grid */}
      <div
        ref={scroller}
        className="flex md:grid md:grid-cols-4 gap-4 md:gap-6 overflow-x-auto scroll-snap-x pb-4 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0"
      >
        {steps.map((step, i) => (
          <div key={i} className="relative group snap-start flex-shrink-0 w-[75vw] sm:w-[60vw] md:w-auto">
            {i < 3 && <div className="hidden md:block absolute top-12 -right-3 w-6 h-0.5 bg-gradient-to-r from-slate-300 to-slate-100 dark:from-slate-700 dark:to-slate-900 z-10" />}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-2xl p-5 text-center h-full hover:shadow-xl hover:-translate-y-2 transition-all duration-300 hover:border-[#5ba3c4]/50 touch-lift card-shine">
              <div className={`inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br ${step.color} text-white rounded-2xl mb-4 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                {step.icon}
              </div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="text-xs font-bold text-slate-400 dark:text-slate-500 tracking-widest uppercase">{step.number}</span>
                <span className="text-[9px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 px-1.5 py-0.5 rounded uppercase tracking-wider">CQC: {step.cqc}</span>
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2 leading-snug">{step.title}</h3>
              <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Position dots — replace the old swipe hint */}
      <div className="flex items-center justify-center gap-2 mt-3 md:hidden">
        {steps.map((step, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Go to step ${step.number}`}
            aria-current={i === active}
            className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5ba3c4] ${
              i === active ? 'w-6 bg-[#5ba3c4]' : 'w-1.5 bg-slate-300 dark:bg-slate-700'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
