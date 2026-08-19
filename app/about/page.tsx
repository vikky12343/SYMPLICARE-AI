'use client';

import Section from '../components/Section';
import TeamMember from '../components/TeamMember';
import { teamData } from '@/app/data/teamData';
import TeamSectionScroll from '../components/TeamSectionScroll';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Suspense, useRef, useState, useEffect } from 'react';
import { 
  HeartHandshake, 
  ShieldCheck, 
  Sparkles, 
  BookOpen, 
  Compass, 
  Cpu, 
  Rocket, 
  Lightbulb, 
  Zap,
  ArrowRight
} from 'lucide-react';

export default function About() {
  const roadmapRef = useRef<HTMLDivElement>(null);
  const founderRef = useRef<HTMLDivElement>(null);

  // Mouse coords for Hero parallax
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHoveredHero, setIsHoveredHero] = useState(false);

  useEffect(() => {
    if (!isHoveredHero) return;
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX - window.innerWidth / 2) / 45;
      const y = (e.clientY - window.innerHeight / 2) / 45;
      setCoords({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isHoveredHero]);

  // Scroll tracking for Roadmap Timeline Line
  const { scrollYProgress: roadmapProgress } = useScroll({
    target: roadmapRef,
    offset: ["start center", "end center"]
  });

  const timelineHeight = useTransform(roadmapProgress, [0, 1], ["0%", "100%"]);

  // Scroll tracking for Founder's Note
  const { scrollYProgress: founderProgress } = useScroll({
    target: founderRef,
    offset: ["start end", "end start"]
  });

  const quoteScale = useTransform(founderProgress, [0, 0.5, 1], [0.8, 1.1, 0.9]);
  const quoteRotate = useTransform(founderProgress, [0, 1], [-10, 10]);

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.6 }
  };

  const stagger = {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true, amount: 0.1 },
    transition: { staggerChildren: 0.12 }
  };

  return (
    <div className="w-full bg-[#f8fcfe] dark:bg-[#090d16] overflow-x-hidden transition-colors duration-300">
      {/* Reads ?section=team, so it needs a Suspense boundary of its own. */}
      <Suspense fallback={null}>
        <TeamSectionScroll />
      </Suspense>
      
      {/* HERO SECTION */}
      <section 
        className="relative py-16 md:py-28 bg-gradient-to-br from-[#0f172a] via-[#0c2340] to-[#1e1b4b] overflow-hidden flex items-center justify-center min-h-[40vh]"
        onMouseEnter={() => setIsHoveredHero(true)}
        onMouseLeave={() => {
          setIsHoveredHero(false);
          setCoords({ x: 0, y: 0 });
        }}
      >
        {/* Abstract animated orbiting background blobs */}
        <motion.div 
          animate={{ 
            x: [0, 40, -30, 0], 
            y: [0, -60, 40, 0],
            scale: [1, 1.2, 0.9, 1] 
          }}
          transition={{ repeat: Infinity, duration: 15, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-[#5ba3c4]/12 blur-3xl pointer-events-none" 
        />
        <motion.div 
          animate={{ 
            x: [0, -50, 30, 0], 
            y: [0, 40, -50, 0],
            scale: [1, 0.85, 1.15, 1] 
          }}
          transition={{ repeat: Infinity, duration: 18, ease: "easeInOut" }}
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-[#ca86bc]/10 blur-3xl pointer-events-none" 
        />
        <motion.div 
          animate={{ 
            x: [0, 30, -40, 0], 
            y: [0, 50, 30, 0],
            scale: [1, 1.1, 0.95, 1] 
          }}
          transition={{ repeat: Infinity, duration: 22, ease: "easeInOut" }}
          className="absolute top-1/2 left-2/3 w-[300px] h-[300px] rounded-full bg-[#6366f1]/8 blur-2xl pointer-events-none" 
        />
        
        {/* Pulsing mesh grids */}
        <div className="absolute inset-0 mesh-bg-pulsing opacity-30 pointer-events-none" />
        <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 text-center flex flex-col items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#77bdda] mb-6 backdrop-blur-xl shadow-lg relative overflow-hidden group cursor-default"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#ca86bc] animate-pulse" /> Our Story
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
          </motion.div>
          
          <motion.div
            style={{ 
              x: coords.x, 
              y: coords.y,
              transition: "transform 0.15s ease-out"
            }}
            className="space-y-4"
          >
            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white tracking-tight leading-[1.1]"
            >
              About <span className="gradient-text font-black">SympliCare AI</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="text-base sm:text-lg lg:text-xl text-slate-300 max-w-xl mx-auto mt-6 font-light leading-relaxed"
            >
              Deep operational understanding. Practical engineering. Crafted for UK care teams.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* MISSION & VALUES */}
      <Section className="py-20 md:py-28 bg-white dark:bg-[#090d16] relative">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div 
            {...fadeInUp}
            className="max-w-2xl flex flex-col justify-center"
          >
            <div className="inline-flex items-center gap-2 bg-[#eef7fc] dark:bg-sky-950/40 text-[#5ba3c4] text-xs font-bold px-3 py-1.5 rounded-full mb-6 uppercase tracking-wider w-max shadow-sm">
              Empowering Shift Care
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950 dark:text-white mb-6 tracking-tight leading-[1.15]">
              Real-World Tools for <br/>
              <span className="gradient-text">Real-World Operations</span>
            </h2>
            <p className="mb-5 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300 font-light">
              SympliCare AI was founded with a singular, clear realization: care home teams are incredibly dedicated but constantly weighed down by fragmented, overly complex administration tools that resist the shift rhythm.
            </p>
            <p className="mb-8 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300 font-light">
              We partnered with shift leaders, compliance managers, and directors to build digital workflows that simplify daily life instead of complicating it. We follow three key product filters:
            </p>

            <ul className="space-y-4 text-sm sm:text-base text-slate-700">
              {[
                'Practical design that requires minimal training and installs in minutes.',
                'Targeted task automation to clear clinical documentation queues.',
                'Total visibility for regulatory audits with structured data structures.',
              ].map((text, i) => (
                <motion.li 
                  key={i} 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.4 }}
                  className="flex gap-4 items-start group"
                >
                  <span className="w-6 h-6 rounded-full bg-[#eef7fc] dark:bg-white/5 flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm group-hover:bg-[#5ba3c4] transition-colors duration-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#5ba3c4] group-hover:bg-white transition-colors duration-300" />
                  </span>
                  <span className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed group-hover:text-slate-900 dark:group-hover:text-white transition-colors duration-300">{text}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            {...fadeInUp}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-3xl border border-[#c8e7f0] dark:border-white/10 bg-gradient-to-br from-[#f0f9fc] via-white to-white dark:from-[#0f172a] dark:via-slate-900 dark:to-slate-900 p-8 shadow-lg hover:shadow-2xl transition-all duration-500 flex flex-col justify-between relative overflow-hidden glow-card-interactive group"
          >
            {/* Background glowing dot */}
            <div className="absolute -right-16 -top-16 w-36 h-36 rounded-full bg-[#77bdda]/10 blur-2xl pointer-events-none transition-transform duration-700 group-hover:scale-125" />
            <div className="absolute -left-16 -bottom-16 w-36 h-36 rounded-full bg-[#ca86bc]/10 blur-2xl pointer-events-none transition-transform duration-700 group-hover:scale-125" />

            <div className="space-y-8 relative z-10">
              <div className="group/mission">
                <h3 className="mb-3.5 font-bold text-slate-950 dark:text-white flex items-center gap-2.5">
                  <Compass className="w-5 h-5 text-[#5ba3c4] transition-transform duration-500 group-hover/mission:rotate-45" /> Our Mission
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-light italic pl-4 border-l-2 border-[#5ba3c4]">
                  &ldquo;To support care teams with simple, reliable, and practical systems that improve operations without adding unnecessary complexity.&rdquo;
                </p>
              </div>

              <div className="border-t border-slate-200/60 dark:border-white/5 pt-6">
                <h3 className="mb-4 font-bold text-slate-950 dark:text-white flex items-center gap-2.5">
                  <HeartHandshake className="w-5 h-5 text-[#6366f1] animate-pulse" /> Core Values
                </h3>
                <ul className="space-y-3.5 text-sm text-slate-600">
                  {[
                    { label: 'Practical', desc: 'Real tools designed for actual shift settings.', color: 'text-sky-500' },
                    { label: 'Clear', desc: 'No complex jargon. Intuitive, fast usability.', color: 'text-indigo-500' },
                    { label: 'Trustworthy', desc: 'Honest about clinical software capabilities.', color: 'text-emerald-500' },
                    { label: 'Respectful', desc: 'Built in partnership with care leaders.', color: 'text-pink-500' },
                  ].map((val, i) => (
                    <li key={i} className="flex gap-3 group/item">
                      <span className={`${val.color} font-semibold flex-shrink-0 mt-0.5 transition-transform duration-300 group-hover/item:scale-125`}>✓</span>
                      <span className="text-slate-600 dark:text-slate-300 leading-relaxed">
                        <strong className="text-slate-900 dark:text-white font-semibold group-hover/item:text-[#5ba3c4] transition-colors">{val.label}:</strong> {val.desc}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* FOUNDER'S NOTE */}
      <Section id="founder-note" className="py-20 md:py-28 bg-gradient-to-br from-white via-[#f0f9fc] to-[#f8fcfe] dark:from-[#090d16] dark:via-[#0c2340]/30 dark:to-[#090d16] relative overflow-hidden">
        {/* Floating shapes background */}
        <div className="absolute top-1/4 right-0 w-80 h-80 rounded-full bg-[#77bdda]/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 left-0 w-80 h-80 rounded-full bg-[#ca86bc]/5 blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4" ref={founderRef}>
          <motion.div 
            {...fadeInUp}
            className="flex items-center gap-3 mb-8 justify-center md:justify-start"
          >
            <div className="h-1 w-12 bg-gradient-to-r from-[#77bdda] to-[#ca86bc] rounded-full" />
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-950 dark:text-white tracking-tight">A Message from Our Founder</h2>
          </motion.div>

          <motion.div 
            {...fadeInUp}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-[#c8e7f0] dark:border-white/10 rounded-3xl p-8 md:p-12 space-y-6 text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed font-light shadow-xl hover:shadow-2xl transition-all duration-500 relative overflow-hidden"
          >
            {/* Animated Quotes Background */}
            <motion.div 
              style={{ scale: quoteScale, rotate: quoteRotate }}
              className="absolute -right-6 -top-12 text-[180px] font-black text-slate-100/70 dark:text-white/5 select-none pointer-events-none font-serif leading-none"
            >
              &rdquo;
            </motion.div>
            <motion.div 
              style={{ scale: quoteScale, rotate: quoteRotate }}
              className="absolute -left-6 -bottom-16 text-[180px] font-black text-slate-100/70 dark:text-white/5 select-none pointer-events-none font-serif leading-none"
            >
              &ldquo;
            </motion.div>

            <p className="relative z-10 leading-relaxed font-normal text-slate-700 dark:text-slate-300">Healthcare should never feel confusing, fragmented or difficult to access. That belief inspired me to start SympliCare AI.</p>

            <p className="relative z-10">Our mission is simple: to bring patients, clinicians and healthcare providers together through intelligent technology that makes healthcare more connected, accessible and efficient.</p>

            <p className="relative z-10">At SympliCare AI, we believe innovation should always serve people. Every decision we make is guided by trust, responsibility and a commitment to improving healthcare experiences and not only through technology, but through meaningful collaboration.</p>

            <blockquote className="relative z-10 text-slate-900 dark:text-white italic border-l-4 border-gradient-to-b from-[#77bdda] to-[#ca86bc] pl-6 py-3 font-normal text-base md:text-lg bg-slate-50/70 dark:bg-white/5 rounded-r-2xl shadow-xs">
              &ldquo;We are building more than a digital platform. We are building a future where better coordination leads to better care for everyone.&rdquo;
            </blockquote>

            <p className="relative z-10 font-normal text-slate-700 dark:text-slate-300">We believe technology should simplify healthcare, strengthen trust and improve lives.</p>

            <p className="relative z-10">Thank you for being part of this journey.</p>

            <div className="relative z-10 pt-6 border-t border-slate-100 dark:border-white/5 flex flex-col gap-1 max-w-xl">
              <span className="font-bold text-slate-950 dark:text-white text-lg signature-underline in-view w-max">Aman Sharma</span>
              <span className="text-xs text-slate-400 dark:text-slate-500 font-semibold tracking-widest uppercase">Founder &amp; CEO, SympliCare AI</span>
              <span className="text-sm text-slate-500 dark:text-slate-400 font-light mt-2">Building the future of connected healthcare through responsible AI and human-centred innovation.</span>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* WHY IT MATTERS */}
      <Section className="py-20 md:py-28 bg-white dark:bg-[#090d16] relative">
        <div className="text-center mb-16">
          <motion.div 
            {...fadeInUp}
            className="inline-flex items-center justify-center gap-2 mb-4"
          >
            <div className="h-0.5 w-6 bg-[#77bdda] rounded-full animate-pulse" />
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-950 dark:text-white tracking-tight">Why It Matters</h2>
            <div className="h-0.5 w-6 bg-[#ca86bc] rounded-full animate-pulse" />
          </motion.div>
          <motion.p 
            {...fadeInUp}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-sm sm:text-base font-light"
          >
            The real-world outcomes of a highly optimized care system.
          </motion.p>
        </div>

        <motion.div 
          variants={stagger}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
        >
          {[
            { icon: <Lightbulb className="w-8 h-8 text-[#5ba3c4]" />, title: 'Better Outcomes', desc: 'When systems are clear and processes are simple, teams can focus on what matters: quality care and resident wellbeing.', color: 'from-[#77bdda] to-[#5a9bb3]', bg: 'bg-[#f0f9fc]', darkBg: 'dark:bg-sky-950/20' },
            { icon: <Zap className="w-8 h-8 text-[#6366f1]" />, title: 'Reduced Burden', desc: 'Less time spent navigating administrative complexity means more energy and time spent directly with people.', color: 'from-[#6366f1] to-[#4338ca]', bg: 'bg-[#eef2ff]', darkBg: 'dark:bg-indigo-950/20' },
            { icon: <ShieldCheck className="w-8 h-8 text-[#ca86bc]" />, title: 'Absolute Confidence', desc: 'Clear systems and organized data mean teams are prepared and fully relaxed during compliance audits.', color: 'from-[#ca86bc] to-[#aa60a0]', bg: 'bg-[#f5e6f3]', darkBg: 'dark:bg-pink-950/20' },
          ].map((item, i) => (
            <motion.div 
              key={i} 
              variants={fadeInUp}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`relative ${item.bg} ${item.darkBg} rounded-3xl p-8 border border-white dark:border-white/5 hover:shadow-2xl transition-all duration-300 flex flex-col items-center text-center group overflow-hidden`}
            >
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${item.color} rounded-t-3xl`} />
              <div className="w-16 h-16 bg-white dark:bg-slate-900 rounded-2xl flex items-center justify-center shadow-md mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                {item.icon}
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-3 group-hover:text-slate-950 dark:group-hover:text-white transition-colors">{item.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed font-light">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* TEAM LEADERSHIP */}
      {/* scroll-mt clears the sticky header when arriving via an #team anchor link */}
      <Section id="team" className="scroll-mt-24 py-20 md:py-28 bg-[#eef7fc]/30 dark:bg-[#0f172a]/20 border-t border-slate-200/50 dark:border-white/10" heading="Meet Our Leadership" subheading="The team building care home solutions with real expertise">
        {/* Wrap rather than a fixed grid so the final row centres instead of leaving an orphan */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-8 max-w-7xl mx-auto">
          {teamData.map((member, i) => (
            <div
              key={member.id}
              className="w-full max-w-sm sm:w-[calc(50%-0.75rem)] md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.34rem)] sm:max-w-none"
            >
              <TeamMember {...member} index={i} />
            </div>
          ))}
        </div>
      </Section>

      {/* ROADMAP TIMELINE */}
      <section 
        className="py-24 md:py-32 bg-gradient-to-br from-[#0f172a] via-[#0c2340] to-[#1e1b4b] relative overflow-hidden border-t-4 border-[#77bdda]"
        ref={roadmapRef}
      >
        <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#77bdda]/8 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#ca86bc]/8 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <motion.h2 
              {...fadeInUp}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight"
            >
              Where We Are Now
            </motion.h2>
            <motion.p 
              {...fadeInUp}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-slate-400 max-w-md mx-auto text-sm sm:text-base font-light"
            >
              Our development roadmap — transparent, milestone-driven, and honest.
            </motion.p>
          </div>

          {/* Interactive vertical timeline line */}
          <div className="relative">
            {/* Background static line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[3px] bg-white/10 rounded-full transform -translate-x-1/2" />
            
            {/* Glowing fill line animated on scroll */}
            <motion.div 
              style={{ height: timelineHeight }}
              className="absolute left-6 md:left-1/2 top-0 w-[3px] bg-gradient-to-b from-[#77bdda] via-[#6366f1] to-[#ca86bc] rounded-full transform -translate-x-1/2 shadow-[0_0_8px_rgba(91,163,196,0.8)]"
            />

            {/* Timeline Steps */}
            <div className="space-y-16 relative">
              {[
                { step: '01', title: 'Actively Learning', text: 'Working on-site with care providers to document shift friction points in real-world environments.', icon: <BookOpen className="w-6 h-6 text-white" />, color: 'from-[#77bdda] to-[#5a9bb3]', delay: 0 },
                { step: '02', title: 'Building Core Platform', text: 'Engineering automated shift documentation features and simplified GDPR compliance logs.', icon: <Cpu className="w-6 h-6 text-white" />, color: 'from-[#6366f1] to-[#4338ca]', delay: 0.15 },
                { step: '03', title: 'Preparing Beta Pilot', text: 'Launching trials with selected early partner care homes across the UK for real-world tuning.', icon: <Rocket className="w-6 h-6 text-white" />, color: 'from-[#ca86bc] to-[#aa60a0]', delay: 0.3 }
              ].map((item, i) => {
                const isEven = i % 2 === 0;
                return (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.6, delay: item.delay }}
                    className={`flex flex-col md:flex-row items-start md:items-center justify-between relative ${isEven ? 'md:flex-row-reverse' : ''}`}
                  >
                    {/* Timeline Node Badge dot */}
                    <div className="absolute left-6 md:left-1/2 w-10 h-10 rounded-full bg-[#0c2340] border-4 border-slate-700 flex items-center justify-center transform -translate-x-1/2 z-20 shadow-md group-hover:border-[#77bdda] transition-all">
                      <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#77bdda] to-[#ca86bc]" />
                    </div>

                    {/* Content Card container */}
                    <div className="w-full md:w-[44%] pl-16 md:pl-0">
                      <motion.div 
                        whileHover={{ y: -5, scale: 1.02 }}
                        className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:bg-white/10 hover:border-white/20 transition-all duration-300 flex flex-col group relative overflow-hidden shadow-xl"
                      >
                        <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${item.color}`} />
                        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                          {item.icon}
                        </div>
                        <div className="text-[10px] font-bold text-[#77bdda] mb-1.5 tracking-widest uppercase">Step {item.step}</div>
                        <h4 className="font-bold text-white text-xl mb-3">{item.title}</h4>
                        <p className="text-slate-300 text-sm leading-relaxed font-light">{item.text}</p>
                      </motion.div>
                    </div>

                    {/* Empty placeholder spacer for desktop symmetry layout */}
                    <div className="hidden md:block w-[44%]" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="relative py-28 md:py-36 overflow-hidden border-t border-slate-200 flex items-center">
        <div className="absolute inset-0 bg-gradient-to-br from-[#77bdda] via-[#6366f1] to-[#ca86bc]" />
        {/* Organic background overlay filters */}
        <div className="absolute inset-0 bg-black/30 backdrop-blur-[1px]" />
        
        {/* Orbital interactive blur elements */}
        <motion.div 
          animate={{ x: [-20, 20, -20], y: [-10, 15, -10] }}
          transition={{ repeat: Infinity, duration: 12 }}
          className="absolute -top-10 -left-10 w-96 h-96 rounded-full bg-white/10 blur-3xl pointer-events-none" 
        />
        <motion.div 
          animate={{ x: [20, -20, 20], y: [15, -10, 15] }}
          transition={{ repeat: Infinity, duration: 14 }}
          className="absolute -bottom-10 -right-10 w-96 h-96 rounded-full bg-white/10 blur-3xl pointer-events-none" 
        />

        <div className="relative z-10 max-w-4xl mx-auto text-center px-6 flex flex-col items-center">
          <motion.h2 
            {...fadeInUp}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight leading-tight"
          >
            Interested in Shaping <br/>
            the Future of Care?
          </motion.h2>
          <motion.p 
            {...fadeInUp}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-white/90 mb-12 text-base sm:text-lg lg:text-xl max-w-2xl font-light leading-relaxed"
          >
            We are actively looking for operational leaders, care professionals, and compliance experts to pilot SympliCare AI alongside us.
          </motion.p>
          <motion.div 
            {...fadeInUp}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-5 justify-center w-full sm:w-auto"
          >
            <Link 
              href="/contact" 
              className="bg-white text-slate-900 px-9 py-4 rounded-2xl font-bold hover:bg-slate-50 transition-all shadow-2xl hover:-translate-y-1 active:scale-95 text-center flex items-center justify-center gap-2 group/btn"
            >
              Join Early Access <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1.5" />
            </Link>
            <Link 
              href="/about#team" 
              className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-9 py-4 rounded-2xl font-semibold hover:bg-white/20 transition-all hover:-translate-y-1 active:scale-95 text-center flex items-center justify-center shadow-lg"
            >
              Meet the Team
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}