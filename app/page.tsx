import Hero from './components/Hero';
import Section from './components/Section';
import ChallengesSection from './components/ChallengesSection';
import HowItWorksSteps from './components/HowItWorksSteps';
import DemoShowcase from './components/DemoShowcase';
import Image from 'next/image';
import Link from 'next/link';
import { teamData } from '@/app/data/teamData';
import MeetTheTeamLink from './components/MeetTheTeamLink';
import {
  FileText,
  FolderOpen,
  ShieldCheck,
  Target,
  RefreshCw,
  Zap,
  Heart,
  Handshake,
  Home as HomeIcon,
  TrendingUp,
  Sparkles,
  Rocket,
  CheckCircle2,
  LayoutDashboard,
  BrainCircuit,
  Building2,
  ArrowRight,
  AlertTriangle,
  Users,
  ClipboardList,
  ShieldAlert,
  MapPin,
  Code2,
  Palette,
  ClipboardCheck,
  CalendarCheck,
} from 'lucide-react';

export default function Home() {
  return (
    <div className="w-full bg-white dark:bg-[#090d16] transition-colors duration-300 mb-[88px] md:mb-0">
      {/* SECTION 1: HERO */}
      <Hero
        subtext="Automate data parsing, eliminate cognitive overload, and keep CQC evidence organised — every day, not just before an inspection."
        subtextDetail="SympliCare AI is a platform built to automate compliance workflows and take the operational burden away from care home managers, shift leads, and compliance teams."
        primaryCTA={{
          label: 'Join Early Access',
          href: '/contact',
        }}
        secondaryCTA={{
          label: 'Book a Call',
          href: 'https://calendly.com/symplicare-ai/new-meeting',
        }}
      />

      {/* SECTION 2: REAL-WORLD CHALLENGES */}
      <ChallengesSection />

      {/* CORE MESSAGE BAND */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-[#0c1a2e] to-slate-900 py-16 md:py-20">
        <div className="absolute inset-0 dot-pattern opacity-30 pointer-events-none" />
        {/* Background texture */}
        <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#5ba3c4]/10 blur-3xl pointer-events-none" />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-[#5b5bde]/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 bg-white/8 border border-white/15 rounded-full px-4 py-1.5 text-xs font-semibold tracking-widest text-[#7ec8e3] uppercase mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5ba3c4]" />
            The Problem We Solve
          </div>

          {/* Core statement */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold text-white leading-[1.15] tracking-tight glow-text">
            Bridging the gap between{' '}
            <span className="relative inline-block">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5ba3c4] to-[#7ec8e3]">
                care delivered
              </span>
            </span>
            {' '}and{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d16ba0] to-[#e89dc4]">
              care documented.
            </span>
          </h2>

          {/* Supporting line */}
          <p className="mt-6 text-slate-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-light">
            When documentation lags behind delivery, compliance gaps widen and risk grows. SympliCare AI automates the gap — parsing data, flagging risk, and building evidence in real time, every shift.
          </p>

          {/* Divider dots */}
          <div className="flex items-center justify-center gap-2 mt-10">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#5ba3c4]/50" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#5ba3c4]/60" />
            <div className="w-2 h-2 rounded-full bg-[#5ba3c4]" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#5ba3c4]/60" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#5ba3c4]/50" />
          </div>
        </div>
      </div>

      {/* SECTION 3: WHAT WE ARE BUILDING */}
      <Section
        id="building"
        heading="Operational Control System for Care Homes"
        subheading="Continuous monitoring and compliance support platform — giving care homes real-time visibility without adding complexity."
        className="bg-[#eef7fc] dark:bg-[#0f172a]/40"
      >
        {/* Key Capabilities — 2×2 card grid above image */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-gradient-to-br from-[#5ba3c4] to-[#5b5bde] rounded-xl flex items-center justify-center shadow-md">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#5ba3c4]">What We Deliver</p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white leading-tight">Key Capabilities</h3>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 md:gap-4">
            {[
              {
                title: 'Structured Documentation',
                desc: 'Aligned with daily workflows — so teams record accurately without slowing down.',
                badge: 'Workflow-first',
                stat: '3 min', statLabel: 'avg. log time',
                gradientFrom: '#5ba3c4', gradientTo: '#4a8bad',
                bgClass: 'bg-sky-50 dark:bg-sky-950/20',
                borderClass: 'border-sky-200 dark:border-sky-800/40',
                hoverBorder: 'hover:border-sky-400',
                iconBg: 'bg-sky-100 dark:bg-sky-900/40',
                iconColor: 'text-sky-600 dark:text-sky-400',
                badgeClass: 'bg-sky-100 text-sky-700 dark:bg-sky-900/60 dark:text-sky-300',
                glowClass: 'group-hover:shadow-sky-100 dark:group-hover:shadow-sky-900/20',
                icon: <FileText className="w-5 h-5" />,
              },
              {
                title: 'Centralised Data',
                desc: 'Eliminate duplication and fragmentation — everything your team needs in one place.',
                badge: 'No silos',
                stat: '1 source', statLabel: 'of truth',
                gradientFrom: '#5b5bde', gradientTo: '#3d3d9f',
                bgClass: 'bg-indigo-50 dark:bg-indigo-950/20',
                borderClass: 'border-indigo-200 dark:border-indigo-800/40',
                hoverBorder: 'hover:border-indigo-400',
                iconBg: 'bg-indigo-100 dark:bg-indigo-900/40',
                iconColor: 'text-indigo-600 dark:text-indigo-400',
                badgeClass: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/60 dark:text-indigo-300',
                glowClass: 'group-hover:shadow-indigo-100 dark:group-hover:shadow-indigo-900/20',
                icon: <FolderOpen className="w-5 h-5" />,
              },
              {
                title: 'Real-Time Dashboards',
                desc: 'Operational visibility across every shift — incidents, compliance, and team activity at a glance.',
                badge: 'Live data',
                stat: '24/7', statLabel: 'visibility',
                gradientFrom: '#d16ba0', gradientTo: '#b14d80',
                bgClass: 'bg-pink-50 dark:bg-pink-950/20',
                borderClass: 'border-pink-200 dark:border-pink-800/40',
                hoverBorder: 'hover:border-pink-400',
                iconBg: 'bg-pink-100 dark:bg-pink-900/40',
                iconColor: 'text-pink-600 dark:text-pink-400',
                badgeClass: 'bg-pink-100 text-pink-700 dark:bg-pink-900/60 dark:text-pink-300',
                glowClass: 'group-hover:shadow-pink-100 dark:group-hover:shadow-pink-900/20',
                icon: <LayoutDashboard className="w-5 h-5" />,
              },
              {
                title: 'Instant Alerts',
                desc: 'Critical events and delays flagged immediately — so no incident goes unnoticed or unactioned.',
                badge: 'Zero delay',
                stat: '<1 min', statLabel: 'alert speed',
                gradientFrom: '#f59e0b', gradientTo: '#d97706',
                bgClass: 'bg-amber-50 dark:bg-amber-950/20',
                borderClass: 'border-amber-200 dark:border-amber-800/40',
                hoverBorder: 'hover:border-amber-400',
                iconBg: 'bg-amber-100 dark:bg-amber-900/40',
                iconColor: 'text-amber-600 dark:text-amber-400',
                badgeClass: 'bg-amber-100 text-amber-700 dark:bg-amber-900/60 dark:text-amber-300',
                glowClass: 'group-hover:shadow-amber-100 dark:group-hover:shadow-amber-900/20',
                icon: <AlertTriangle className="w-5 h-5" />,
              },
            ].map((cap, i) => (
              <div
                key={i}
                className={`group relative overflow-hidden rounded-2xl border ${cap.borderClass} ${cap.hoverBorder} ${cap.bgClass} p-5 shadow-sm hover:shadow-xl ${cap.glowClass} transition-all duration-300 hover:-translate-y-2 cursor-default card-shine tilt-card`}
              >
                {/* Top row: icon + stat */}
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-11 h-11 rounded-xl ${cap.iconBg} ${cap.iconColor} flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                    {cap.icon}
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-extrabold text-slate-900 dark:text-white leading-none">{cap.stat}</p>
                    <p className="text-[10px] text-slate-400 font-medium mt-0.5">{cap.statLabel}</p>
                  </div>
                </div>

                {/* Badge */}
                <span className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider mb-2 ${cap.badgeClass}`}>
                  {cap.badge}
                </span>

                {/* Text */}
                <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-snug mb-1">{cap.title}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{cap.desc}</p>

                {/* Decorative gradient corner */}
                <div
                  className="pointer-events-none absolute -bottom-6 -right-6 w-20 h-20 rounded-full opacity-20 group-hover:opacity-40 transition-opacity duration-300 blur-xl"
                  style={{ background: `linear-gradient(135deg, ${cap.gradientFrom}, ${cap.gradientTo})` }}
                />
              </div>
            ))}
          </div>

          {/* Closing positioning statement */}
          <p className="text-slate-500 dark:text-slate-400 italic mt-6 text-sm border-l-2 border-[#5ba3c4]/40 pl-4">
            &ldquo;Not a note-taking tool. An operational control system built for inspection-ready care homes.&rdquo;
          </p>
        </div>

      </Section>

      {/* VIDEO SHOWCASE SECTION */}
      <section className="py-12 md:py-16 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-[#5ba3c4]/15 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-[#d16ba0]/10 blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          {/* Header */}
          <div className="text-center mb-10 md:mb-16">
            <div className="inline-flex items-center gap-2 bg-rose-500/10 border border-rose-500/30 rounded-full px-4 py-2 text-sm text-rose-300 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-400"></span>
              </span>
              Core Differentiator
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
              What happens when{' '}
              <span className="gradient-text">something goes wrong?</span>
            </h2>
            <p className="text-slate-300 max-w-2xl mx-auto text-lg leading-relaxed">
              Instant alerts ensure incidents are not missed and action can be taken immediately.{' '}
              <span className="text-white font-medium">SympliCare AI</span> keeps your team in control — before a small issue becomes a serious one.
            </p>
          </div>

          <DemoShowcase />
        </div>
      </section>

      {/* SECTION 4: HOW IT WORKS */}
      <Section
        id="how-it-works"
        heading="How It Works"
        subheading="Four steps from care delivered to CQC-ready evidence"
        className="bg-white dark:bg-slate-900 text-center"
      >
        <HowItWorksSteps />
      </Section>

      {/* SECTION 5: BUILT WITH INDUSTRY INPUT + IMAGE GALLERY */}
      <section className="py-12 md:py-16 bg-[#eef7fc] dark:bg-slate-900/60 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="animate-fade-left">
              <div className="inline-flex items-center gap-2 bg-[#ddf2ff] dark:bg-sky-950/40 text-[#5ba3c4] text-xs font-bold px-4 py-2 rounded-full mb-6 uppercase tracking-wide">
                Industry-Led
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
                AI-First Platform,<br />
                <span className="gradient-text">Industry Validated</span>
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed mb-10 font-light">
                SympliCare AI automates data parsing and workflow intelligence — validated with care home professionals so the automation fits real operational contexts, not theoretical ones.
              </p>
              {/* Stats row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { value: 'Deep', label: 'Care Team Discovery', color: 'text-[#5ba3c4]' },
                  { value: 'Ongoing', label: 'User-Led Research', color: 'text-[#5b5bde]' },
                  { value: 'UK', label: 'Care Home Focus', color: 'text-[#d16ba0]' },
                ].map((s, i) => (
                  <div key={i} className="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-2xl p-5 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                    <p className={`text-3xl font-bold ${s.color} mb-2`}>{s.value}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 font-semibold leading-tight">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Image grid */}
            <div className="grid grid-cols-2 gap-5 animate-fade-right">
              <div className="space-y-5">
                <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-[4/3] hover:shadow-xl transition-shadow">
                  <Image src="/images/hero/communal-dining.jpg" alt="Care worker with residents at a communal table" width={500} height={400} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-square hover:shadow-xl transition-shadow">
                  <Image src="/images/hero/carer-resident-conversation.jpg" alt="Care worker laughing with a resident" width={400} height={400} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                </div>
              </div>
              <div className="space-y-5 pt-8">
                <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-square hover:shadow-xl transition-shadow">
                  <Image src="/images/hero/care-team-support.jpg" alt="Care worker sharing a moment with a resident" width={400} height={400} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-[4/3] hover:shadow-xl transition-shadow">
                  <Image src="/images/hero/carer-resident-wheelchair.jpg" alt="Nurse in conversation with a resident using a wheelchair" width={500} height={400} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: OUR APPROACH */}
      <Section
        id="approach"
        heading="Our Approach"
        subheading="SympliCare AI automates the cognitive and administrative workload — giving providers intelligence, not just information."
        className="bg-white dark:bg-slate-900 text-center"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              gradient: 'from-[#77bdda] to-[#5a9bb3]',
              bg: 'bg-[#f0f9fc]',
              darkBg: 'dark:bg-sky-950/20',
              icon: <Target className="w-10 h-10 text-[#5ba3c4]" />,
              title: 'Continuous Operational Awareness',
              desc: 'Reduces reliance on reactive processes. Managers see what is happening across every shift — not just when something goes wrong.',
              tags: ['Always-on', 'Proactive'],
            },
            {
              gradient: 'from-[#6366f1] to-[#4338ca]',
              bg: 'bg-[#eef2ff]',
              darkBg: 'dark:bg-indigo-950/20',
              icon: <RefreshCw className="w-10 h-10 text-[#6366f1]" />,
              title: 'Fits Existing Workflows',
              desc: 'No process overhaul required. SympliCare AI sits alongside how your team already works — adding clarity, not complexity.',
              tags: ['Non-Disruptive', 'Flexible'],
            },
            {
              gradient: 'from-[#ca86bc] to-[#aa60a0]',
              bg: 'bg-[#f5e6f3]',
              darkBg: 'dark:bg-pink-950/20',
              icon: <Zap className="w-10 h-10 text-[#ca86bc]" />,
              title: 'Built for CQC Readiness',
              desc: 'Evidence is continuously organised against Safe, Well-Led, and Responsive domains. When CQC calls, you open a dashboard — not a filing cabinet.',
              tags: ['CQC-Aligned', 'Always Ready'],
            },
          ].map((item, i) => (
            <div key={i} className={`group relative ${item.bg} ${item.darkBg} rounded-2xl p-7 border border-white dark:border-white/5 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden flex flex-col items-center card-shine`}>
              {/* Gradient accent line */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${item.gradient} rounded-t-2xl`} />
              <div className="mb-5 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">{item.title}</h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-5">{item.desc}</p>
              <div className="flex gap-2 flex-wrap justify-center">
                {item.tags.map((tag, j) => (
                  <span key={j} className={`bg-gradient-to-r ${item.gradient} text-white text-xs px-2.5 py-1 rounded-full font-medium`}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* WHAT MAKES IT DIFFERENT + WHO IT'S FOR + OUTCOMES */}
      <section className="py-14 md:py-20 bg-slate-950 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-[#5b5bde]/8 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-[#5ba3c4]/8 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-xs font-bold tracking-widest text-slate-400 uppercase mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5ba3c4]" /> Platform Intelligence
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight tracking-tight">
              Built Different, By Design
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 lg:gap-8">

            {/* What Makes It Different */}
            <div className="lg:col-span-1 bg-white/5 border border-white/10 rounded-3xl p-5 sm:p-8 hover:border-[#5ba3c4]/40 transition-colors duration-300">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#5ba3c4] to-[#5b5bde] flex items-center justify-center mb-6 shadow-lg">
                <BrainCircuit className="w-5 h-5 text-white" />
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#5ba3c4] mb-3">Differentiator</p>
              <h3 className="text-xl font-bold text-white mb-4 leading-snug">AI Automation — Not Just Software</h3>
              <p className="text-slate-400 text-sm mb-6 leading-relaxed">SympliCare AI is fundamentally a platform designed to automate data parsing and take the cognitive workload away from providers — not replicate what an independent consultant does.</p>
              <ul className="space-y-3">
                {[
                  'Automated data parsing — zero manual collation',
                  'AI workflow efficiencies across every shift',
                  'Cognitive load removed from care managers',
                  'Continuous compliance signals, not periodic reports',
                  'Human advisory included as added value, not the core mechanism',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#5ba3c4] flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Who It Is For */}
            <div className="lg:col-span-1 bg-white/5 border border-white/10 rounded-3xl p-5 sm:p-8 hover:border-[#d16ba0]/40 transition-colors duration-300">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#d16ba0] to-[#b14d80] flex items-center justify-center mb-6 shadow-lg">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#d16ba0] mb-3">Audience</p>
              <h3 className="text-xl font-bold text-white mb-4 leading-snug">Who It Is For</h3>
              <p className="text-slate-400 text-sm mb-6 leading-relaxed">Designed for the individuals responsible for maintaining operational quality and regulatory readiness every single day.</p>
              <ul className="space-y-4">
                {[
                  { role: 'Care Home Managers', desc: 'Full operational visibility without chasing the team for updates.' },
                  { role: 'Shift Leads', desc: 'Log incidents fast, handover clearly, stay on top of every shift.' },
                  { role: 'Compliance Teams', desc: 'Evidence always organised, always CQC-ready, zero scramble.' },
                ].map((item, i) => (
                  <li key={i} className="border-l-2 border-[#d16ba0]/40 pl-4">
                    <p className="text-sm font-semibold text-white">{item.role}</p>
                    <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{item.desc}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Outcomes + Current Status */}
            <div className="md:col-span-2 lg:col-span-1 flex flex-col gap-5 sm:gap-6 sm:flex-row lg:flex-col">
              {/* Outcomes */}
              <div className="bg-white/5 border border-white/10 rounded-3xl p-5 sm:p-8 hover:border-emerald-500/40 transition-colors duration-300 flex-1">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center mb-6 shadow-lg">
                  <CheckCircle2 className="w-5 h-5 text-white" />
                </div>
                <p className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-3">Outcomes</p>
                <h3 className="text-xl font-bold text-white mb-4 leading-snug">What You Get</h3>
                <ul className="space-y-3">
                  {[
                    'Reduced administrative burden on care teams',
                    'Improved visibility across all operations',
                    'Lower compliance risk day-to-day',
                    'Better preparedness for CQC inspections',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Current Status */}
              <div className="bg-emerald-950/30 border border-emerald-500/20 rounded-3xl p-6 hover:border-emerald-500/40 transition-colors duration-300">
                <div className="flex items-center gap-2 mb-4">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
                  </span>
                  <p className="text-xs font-bold uppercase tracking-widest text-emerald-400">Current Status</p>
                </div>
                <ul className="space-y-2">
                  {[
                    'Pilot-ready product',
                    'Early access applications open',
                    'Built with 20+ care home professionals',
                    'Focused on UK care home settings',
                  ].map((item, i) => (
                    <li key={i} className="text-sm text-slate-300 flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-emerald-400 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 6.5: LEADERSHIP TEASER — credibility signal placed just before the CTAs */}
      <section className="py-14 md:py-20 bg-white dark:bg-[#090d16] transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 md:mb-14">
            <div className="inline-flex items-center gap-2 bg-[#ddf2ff] dark:bg-sky-950/40 text-[#5ba3c4] text-xs font-bold px-4 py-2 rounded-full mb-5 uppercase tracking-widest">
              <Users className="w-3.5 h-3.5" /> The People Behind It
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4 leading-tight tracking-tight">
              Clinicians and Engineers, <span className="gradient-text">Side by Side</span>
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed font-light">
              Practising NHS clinical leadership and public health research sit alongside the engineering — so what we build is safe, compliant, and grounded in real care settings.
            </p>
          </div>

          {/* Face row — sourced from the same data as the About page so the two never drift */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-8 sm:gap-x-10 md:gap-x-12 mb-10 md:mb-12">
            {teamData.map((member) => (
              <div key={member.id} className="flex flex-col items-center text-center w-[132px] sm:w-[148px] group">
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden mb-3 ring-2 ring-slate-100 dark:ring-white/10 group-hover:ring-[#5ba3c4] shadow-md transition-all duration-300">
                  <Image
                    src={member.avatarUrl}
                    alt={member.name}
                    width={192}
                    height={192}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight">{member.name}</p>
                {member.role && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-snug mt-1 font-light">{member.role}</p>
                )}
              </div>
            ))}
          </div>

          <div className="text-center">
            <MeetTheTeamLink />
          </div>
        </div>
      </section>

      {/* SECTION 7: CAREERS */}
      <section id="careers" className="py-14 md:py-20 bg-[#eef7fc] dark:bg-[#0f172a]/40 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300 text-xs font-bold px-4 py-2 rounded-full mb-5 uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" /> We&apos;re Hiring
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4 leading-tight tracking-tight">Join Our Team</h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed font-light">
              Help us build a platform that genuinely improves care home operations across the UK.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8">
            {/* Why Join */}
            <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-white/10 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-md">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Why Join Us?</h3>
              </div>
              <ul className="space-y-4">
                {[
                  { icon: <Heart className="w-4 h-4 text-rose-500" />, bg: 'bg-rose-50 dark:bg-rose-900/20', text: 'Work on a product that directly impacts real lives' },
                  { icon: <Handshake className="w-4 h-4 text-blue-500" />, bg: 'bg-blue-50 dark:bg-blue-900/20', text: 'Collaborate with industry experts and care professionals' },
                  { icon: <HomeIcon className="w-4 h-4 text-emerald-500" />, bg: 'bg-emerald-50 dark:bg-emerald-900/20', text: 'Flexible, remote-first workplace culture' },
                  { icon: <TrendingUp className="w-4 h-4 text-indigo-500" />, bg: 'bg-indigo-50 dark:bg-indigo-900/20', text: 'Continuous learning and professional growth' },
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3.5">
                    <span className={`w-8 h-8 rounded-xl ${item.bg} flex items-center justify-center flex-shrink-0 mt-0.5`}>{item.icon}</span>
                    <span className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Open Positions */}
            <div className="lg:col-span-3 bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-white/10 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#5b5bde] to-[#7c3aed] flex items-center justify-center shadow-md">
                  <Rocket className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Open Positions</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7">
                {[
                  { icon: <Code2 className="w-4 h-4" />, role: 'Full Stack Developer', type: 'Full-time', iconBg: 'bg-sky-100 dark:bg-sky-900/40', iconColor: 'text-sky-600 dark:text-sky-400', badge: 'bg-sky-100 dark:bg-sky-900/40 text-sky-700 dark:text-sky-300' },
                  { icon: <Palette className="w-4 h-4" />, role: 'UX / UI Designer', type: 'Full-time', iconBg: 'bg-violet-100 dark:bg-violet-900/40', iconColor: 'text-violet-600 dark:text-violet-400', badge: 'bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300' },
                  { icon: <ClipboardCheck className="w-4 h-4" />, role: 'Care Operations Consultant', type: 'Full-time', iconBg: 'bg-pink-100 dark:bg-pink-900/40', iconColor: 'text-pink-600 dark:text-pink-400', badge: 'bg-pink-100 dark:bg-pink-900/40 text-pink-700 dark:text-pink-300' },
                  { icon: <Target className="w-4 h-4" />, role: 'Product Manager', type: 'Full-time', iconBg: 'bg-emerald-100 dark:bg-emerald-900/40', iconColor: 'text-emerald-600 dark:text-emerald-400', badge: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-3.5 rounded-2xl border border-slate-100 dark:border-white/8 bg-slate-50 dark:bg-slate-800/50 hover:border-slate-300 dark:hover:border-white/20 hover:shadow-sm transition-all duration-200 group">
                    <span className={`w-9 h-9 rounded-xl ${item.iconBg} ${item.iconColor} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-200`}>{item.icon}</span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-800 dark:text-white leading-snug truncate">{item.role}</p>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wide ${item.badge}`}>{item.type}</span>
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/careers" className="btn-gradient text-white px-6 py-3 rounded-xl font-semibold text-sm shadow-lg hover:-translate-y-0.5 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5ba3c4] focus-visible:ring-offset-2 transition-all inline-flex items-center gap-2 w-full sm:w-auto justify-center">
                View All Positions <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: FINAL CTA */}
      <section className="relative py-16 sm:py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#0c2340]" />
        <div className="absolute top-0 left-0 w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] rounded-full bg-[#77bdda]/15 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] rounded-full bg-[#ca86bc]/15 blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-[#5b5bde]/8 blur-3xl pointer-events-none" />
        <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          {/* Live badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 text-xs sm:text-sm text-white/80 mb-6 sm:mb-8">
            <span className="relative flex h-2 w-2 flex-shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            Limited Early Access — Applications Open Now
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold text-white mb-5 leading-[1.1] tracking-tight">
            Apply for early access or{' '}
            <span className="gradient-text">book a call</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 mb-8 sm:mb-10 leading-relaxed max-w-2xl mx-auto">
            Explore how SympliCare AI can support your care home operations. Built for managers, shift leads, and compliance teams who need to stay CQC-ready every day.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-12 sm:mb-16">
            <Link href="/contact" className="btn-gradient text-white px-7 sm:px-8 py-3.5 sm:py-4 rounded-xl font-semibold shadow-xl text-sm sm:text-base hover:-translate-y-0.5 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5ba3c4] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 transition-all text-center inline-flex items-center justify-center gap-2">
              Join Early Access <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/contact" className="bg-white/10 backdrop-blur-sm border border-white/25 text-white px-7 sm:px-8 py-3.5 sm:py-4 rounded-xl font-semibold hover:bg-white/20 hover:-translate-y-0.5 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5ba3c4] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 transition-all text-center text-sm sm:text-base inline-flex items-center justify-center gap-2">
              <CalendarCheck className="w-4 h-4" /> Schedule a Demo
            </Link>
          </div>

          {/* Premium trust bar */}
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {[
              { icon: <Users className="w-3.5 h-3.5" />, label: 'Built with 20+ Care Professionals' },
              { icon: <ClipboardList className="w-3.5 h-3.5" />, label: 'CQC Framework Aligned' },
              { icon: <ShieldAlert className="w-3.5 h-3.5" />, label: 'GDPR Compliant' },
              { icon: <MapPin className="w-3.5 h-3.5" />, label: 'UK Care Home Focused' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 bg-white/6 border border-white/12 rounded-full px-3.5 py-2 text-xs text-white/70 hover:bg-white/10 hover:text-white/90 transition-colors duration-200">
                <span className="text-[#5ba3c4]">{item.icon}</span>
                {item.label}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
