'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { Building2, ShieldCheck, Users, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface HeroProps {
  subtext: string;
  subtextDetail?: string;
  primaryCTA: { label: string; href: string };
  secondaryCTA: { label: string; href: string };
}

const slides = [
  { src: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200&h=800&fit=crop', alt: 'Care team providing support', caption: 'Empowering Care Teams' },
  { src: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=1200&h=800&fit=crop', alt: 'Healthcare professional with elderly patient', caption: 'Compassionate Operations' },
  { src: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=1200&h=800&fit=crop', alt: 'Digital healthcare dashboard', caption: 'Smart Documentation' },
  { src: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=1200&h=800&fit=crop', alt: 'Care home operations', caption: 'Simplified Workflows' },
];

const trustBadges = [
  { icon: <Building2 className="w-3.5 h-3.5" />, text: 'For Managers, Shift Leads & Compliance Teams' },
  { icon: <ShieldCheck className="w-3.5 h-3.5" />, text: 'GDPR Compliant' },
  { icon: <Users className="w-3.5 h-3.5" />, text: 'Designed with Care Teams' },
];

const floatingStats = [
  { value: '20+', label: 'Care Professionals', color: 'from-sky-500 to-blue-600' },
  { value: 'CQC', label: 'Framework Aligned', color: 'from-emerald-500 to-teal-600' },
  { value: '3 min', label: 'Incident Log Time', color: 'from-violet-500 to-purple-600' },
];

export default function Hero({ subtext, subtextDetail, primaryCTA, secondaryCTA }: HeroProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showMobileCTA, setShowMobileCTA] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => setCurrentIndex((p) => (p + 1) % slides.length), 5000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  useEffect(() => {
    const timer = setTimeout(() => setShowMobileCTA(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  const prev = () => setCurrentIndex((p) => (p - 1 + slides.length) % slides.length);
  const next = () => setCurrentIndex((p) => (p + 1) % slides.length);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    heroRef.current.style.setProperty('--mx', `${x}%`);
    heroRef.current.style.setProperty('--my', `${y}%`);
  }, []);

  const handleImageMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rx = ((y - centerY) / centerY) * -8;
    const ry = ((x - centerX) / centerX) * 8;
    card.style.setProperty('--rx', `${rx}deg`);
    card.style.setProperty('--ry', `${ry}deg`);
  }, []);

  const handleImageMouseLeave = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
  }, []);

  return (
    <>
      <section ref={heroRef} onMouseMove={handleMouseMove} className="relative flex flex-col bg-gradient-to-br from-slate-900 via-[#0c1624] to-slate-950 overflow-hidden min-h-[100svh] md:min-h-0">
        {/* Mouse spotlight */}
        <div className="spotlight" style={{ background: 'radial-gradient(600px circle at var(--mx, 50%) var(--my, 50%), rgba(91,163,196,0.07), transparent 50%)' }} />
        {/* Animated blob backgrounds */}
        <div className="absolute top-0 left-0 w-[400px] h-[400px] md:w-[700px] md:h-[700px] rounded-full bg-[#5ba3c4]/10 blur-3xl pointer-events-none animate-blob-orbit-1" />
        <div className="absolute bottom-0 right-0 w-[300px] h-[300px] md:w-[600px] md:h-[600px] rounded-full bg-[#d16ba0]/10 blur-3xl pointer-events-none animate-blob-orbit-2" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] md:w-[900px] md:h-[900px] rounded-full bg-[#5b5bde]/6 blur-3xl pointer-events-none animate-blob-orbit-3" />
        <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none" />

        <div className="relative z-10 flex-1 flex flex-col">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-6 pb-8 md:pt-10 md:pb-16 flex-1 flex flex-col">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center flex-1">

              {/* ── TEXT COLUMN ── */}
              <motion.div
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-5 md:space-y-7 order-1"
              >
                {/* Live badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-3.5 py-1.5 text-xs text-emerald-300 w-fit glow-pulse"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                  </span>
                  Now Accepting Early Access Applicants
                </motion.div>

                {/* Headline */}
                <motion.h1
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-white leading-[1.08] tracking-tight"
                >
                  CQC called.{' '}
                  <span className="headline-gradient">
                    Is your evidence ready?
                  </span>
                </motion.h1>

                {/* Divider */}
                <motion.div
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="w-14 h-[3px] rounded-full bg-gradient-to-r from-[#5ba3c4] to-[#7ec8e3] origin-left"
                />

                {/* Subtext */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55, duration: 0.6 }}
                  className="space-y-2.5 max-w-[32rem]"
                >
                  <p className="text-base sm:text-lg text-white/95 font-medium leading-relaxed">{subtext}</p>
                  {subtextDetail && (
                    <p className="text-sm sm:text-[0.95rem] text-slate-400 leading-relaxed">{subtextDetail}</p>
                  )}
                </motion.div>

                {/* CTAs */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.65, duration: 0.6 }}
                  className="flex flex-col sm:flex-row gap-3 pt-1"
                >
                  <a
                    href={primaryCTA.href}
                    className="btn-gradient text-white px-7 py-4 rounded-xl font-semibold text-base shadow-xl text-center touch-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5ba3c4] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 relative overflow-hidden group"
                  >
                    <span className="relative z-10">{primaryCTA.label} →</span>
                    <span className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300 rounded-xl" />
                  </a>
                  <a
                    href={secondaryCTA.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-7 py-4 rounded-xl font-semibold text-base hover:bg-white/20 touch-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5ba3c4] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 transition-all duration-300"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                    {secondaryCTA.label}
                  </a>
                </motion.div>

                {/* Trust badges — horizontal scroll on mobile */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                  className="flex gap-2 overflow-x-auto pb-1 scroll-snap-x -mx-1 px-1 md:flex-wrap md:overflow-visible"
                >
                  {trustBadges.map((b, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-1.5 bg-white/8 border border-white/12 rounded-lg px-3 py-2 text-[11px] text-white/75 hover:bg-white/12 transition-colors flex-shrink-0 snap-start"
                    >
                      <span className="text-[#5ba3c4]">{b.icon}</span>
                      {b.text}
                    </div>
                  ))}
                </motion.div>

                {/* Floating stats — horizontal on mobile */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9, duration: 0.6 }}
                  className="grid grid-cols-3 gap-2 pt-1 md:pt-0"
                >
                  {floatingStats.map((s, i) => (
                    <div key={i} className={`relative overflow-hidden rounded-xl bg-gradient-to-br ${s.color} p-3 text-white shadow-lg float-badge`} style={{ animationDelay: `${i * 0.4}s` }}>
                      <p className="text-lg sm:text-xl font-extrabold leading-none">{s.value}</p>
                      <p className="text-[9px] sm:text-[10px] text-white/80 mt-1 leading-tight">{s.label}</p>
                      <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-white/10" />
                    </div>
                  ))}
                </motion.div>
              </motion.div>

              {/* ── IMAGE COLUMN ── */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="relative order-2 lg:order-2"
              >
                {/* Glow behind image */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#5ba3c4]/25 to-[#d16ba0]/20 blur-3xl rounded-3xl transform scale-110 pointer-events-none" />

                {/* 3D tilt wrapper */}
                <div
                  className="tilt-card relative"
                  onMouseMove={handleImageMouseMove}
                  onMouseLeave={handleImageMouseLeave}
                >

                {/* Floating live dashboard mockup — top-left on desktop */}
                <div className="hidden lg:block absolute -left-12 top-8 z-30 live-float">
                  <div className="bg-slate-950/90 border border-white/10 rounded-2xl p-4 backdrop-blur-xl shadow-2xl w-52">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                      </span>
                      <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">Live Dashboard</span>
                    </div>
                    <div className="space-y-2">
                      {[
                        { label: 'Compliance', val: '98%', color: 'bg-emerald-500', w: 'w-[98%]' },
                        { label: 'Incidents Today', val: '2', color: 'bg-rose-500', w: 'w-[20%]' },
                        { label: 'Tasks Complete', val: '94%', color: 'bg-sky-500', w: 'w-[94%]' },
                      ].map((m, i) => (
                        <div key={i}>
                          <div className="flex justify-between text-[9px] mb-1">
                            <span className="text-slate-400">{m.label}</span>
                            <span className="text-white font-bold">{m.val}</span>
                          </div>
                          <div className="h-1 bg-white/10 rounded-full">
                            <motion.div
                              className={`h-1 rounded-full ${m.color}`}
                              initial={{ width: 0 }}
                              animate={{ width: m.w }}
                              transition={{ delay: 1.2 + i * 0.2, duration: 0.8, ease: 'easeOut' }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Floating alert card — bottom-right on desktop */}
                <div className="hidden lg:block absolute -right-10 -bottom-6 z-30 live-float" style={{ animationDelay: '1.5s' }}>
                  <div className="bg-slate-950/90 border border-rose-500/30 rounded-xl p-3.5 backdrop-blur-xl shadow-2xl w-48">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500 live-ping text-rose-500" />
                      <span className="text-[9px] font-bold text-rose-400 uppercase tracking-wider">Alert</span>
                    </div>
                    <p className="text-[10px] text-white font-semibold leading-snug">Incident logged — Room 14</p>
                    <p className="text-[9px] text-slate-400 mt-0.5">2 min ago · CQC-flagged</p>
                  </div>
                </div>

                <div className="relative rounded-2xl md:rounded-3xl overflow-hidden border border-white/10 shadow-2xl aspect-[4/3] img-zoom-wrap"
                  onMouseEnter={() => setIsPlaying(false)}
                  onMouseLeave={() => setIsPlaying(true)}
                >
                  <AnimatePresence mode="wait">
                    {slides.map((slide, idx) =>
                      idx === currentIndex ? (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, scale: 1.04 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.98 }}
                          transition={{ duration: 0.7 }}
                          className="absolute inset-0"
                        >
                          <Image src={slide.src} alt={slide.alt} fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" priority={idx === 0} />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="absolute bottom-4 left-4 text-white text-xs font-semibold bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/15"
                          >
                            {slide.caption}
                          </motion.div>
                        </motion.div>
                      ) : null
                    )}
                  </AnimatePresence>

                  {/* Status card */}
                  <div className="absolute top-4 right-4 bg-slate-950/85 border border-white/10 rounded-xl p-3 shadow-xl text-white z-20 backdrop-blur-md min-w-[120px]">
                    <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Product Status</p>
                    <p className="text-base font-bold text-white mt-0.5">Pilot-ready</p>
                    <p className="text-[10px] text-emerald-400 font-semibold mt-1.5 flex items-center gap-1">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
                      </span>
                      Early access open
                    </p>
                  </div>

                  {/* Nav arrows */}
                  <button onClick={prev} aria-label="Previous slide" className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 border border-white/10 text-white flex items-center justify-center hover:bg-black/60 transition-all backdrop-blur-sm touch-lift z-20">
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button onClick={next} aria-label="Next slide" className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 border border-white/10 text-white flex items-center justify-center hover:bg-black/60 transition-all backdrop-blur-sm touch-lift z-20">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Dot indicators */}
                <div className="flex justify-center gap-2 mt-4">
                  {slides.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentIndex ? 'bg-[#5ba3c4] w-6' : 'bg-white/25 w-1.5 hover:bg-white/40'}`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>
                </div> {/* end tilt-card */}
              </motion.div>

            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="relative z-10 border-t border-white/8 bg-white/4 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 md:py-7">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 text-center">
              {[
                { value: '20+', label: 'Care Professionals Involved in Build' },
                { value: 'CQC', label: 'Framework Aligned (Safe, Well-Led, Responsive)' },
                { value: '3 min', label: 'Target Incident Log Time' },
                { value: 'UK', label: 'Care Home Focused' },
              ].map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
                  className="space-y-1"
                >
                  <p className="text-2xl md:text-3xl font-bold text-white">{s.value}</p>
                  <p className="text-[10px] md:text-xs text-slate-400 tracking-wide leading-tight">{s.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile sticky CTA bar */}
      {showMobileCTA && (
        <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden mobile-cta-bar">
          <div className="bg-slate-900/95 backdrop-blur-xl border-t border-white/10 px-4 pt-3 pb-3 flex gap-3">
            <a href={primaryCTA.href} className="btn-gradient flex-1 text-white py-3 rounded-xl font-semibold text-sm text-center touch-lift shadow-lg">
              Join Early Access →
            </a>
            <a href={secondaryCTA.href} target="_blank" rel="noopener noreferrer" className="bg-white/10 border border-white/20 text-white px-4 py-3 rounded-xl font-semibold text-sm text-center touch-lift">
              Call
            </a>
          </div>
          {/* Safe-area spacer: fills the home-indicator zone on notch phones and Android gesture bar */}
          <div className="bg-slate-900/95" style={{ height: 'env(safe-area-inset-bottom, 0px)', minHeight: 0 }} />
        </div>
      )}
    </>
  );
}
