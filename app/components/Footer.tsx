'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Building2, Lock, ShieldCheck, Mail, ArrowUp } from 'lucide-react';
import { TEAM_SECTION_HREF, scrollToTeamSection } from '@/app/lib/teamSection';

const trustBadges = [
  { icon: <Building2 className="w-3.5 h-3.5" />, label: 'UK Care Homes' },
  { icon: <Lock className="w-3.5 h-3.5" />, label: 'GDPR Compliant' },
  { icon: <ShieldCheck className="w-3.5 h-3.5" />, label: 'Industry Verified' },
];

const TEAM_LINK = 'team';
const navLinks = [['/', 'Home'], ['/about', 'About'], [TEAM_LINK, 'Our Team'], ['/careers', 'Careers'], ['/contact', 'Contact']];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const pathname = usePathname();
  const [showScrollButton, setShowScrollButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollButton(window.scrollY > 300);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <>
      {/* Scroll-to-top button */}
      {showScrollButton && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-24 right-4 md:bottom-8 md:right-8 z-40 h-11 w-11 md:h-12 md:w-12 rounded-full bg-gradient-to-br from-[#5ba3c4] to-[#5b5bde] text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5ba3c4] focus-visible:ring-offset-2 flex items-center justify-center"
          aria-label="Back to top"
          title="Back to top"
        >
          <ArrowUp className="w-5 h-5" strokeWidth={2.5} />
        </button>
      )}

      <footer className="relative overflow-hidden bg-gradient-to-br from-[#0a1628] via-[#0c2340] to-[#0a1628] border-t border-white/8">
        {/* Top accent hairline + ambient glow */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#5ba3c4]/40 to-transparent" />
        <div className="pointer-events-none absolute -top-32 left-1/3 h-72 w-72 rounded-full bg-[#5ba3c4]/6 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-1/4 h-64 w-64 rounded-full bg-[#5b5bde]/6 blur-3xl" />

        {/* ── Main grid ── */}
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-12 pb-10 md:pt-16 md:pb-14">

          {/* Brand + Nav + Connect share one row on desktop so the full width is used */}
          <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-8 lg:gap-x-10 gap-y-10 mb-10 md:mb-12">

          {/* Brand block — always full-width on mobile */}
          <div className="col-span-2 lg:col-span-5 pb-8 lg:pb-0 border-b border-white/8 lg:border-0">
            <Link href="/" className="inline-flex items-center gap-3 group mb-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5ba3c4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1628] rounded-xl p-1 -m-1">
              <div className="w-10 h-10 flex items-center justify-center flex-shrink-0">
                <Image src="/brand/logo-mark.png" alt="" aria-hidden="true" width={40} height={40} className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105" />
              </div>
              <span className="font-bold text-white text-base tracking-tight">
                SympliCare <span className="gradient-text font-black">AI</span>
              </span>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed mb-5 max-w-sm">
              Supporting UK care home teams with practical, structured compliance management — built for managers, shift leads, and compliance officers.
            </p>

            {/* Trust badges — 3-col grid on mobile, flex-wrap on md+ */}
            <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap">
              {trustBadges.map((badge, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row items-center sm:items-center gap-1 sm:gap-2 bg-white/6 border border-white/10 rounded-xl px-2.5 sm:px-3 py-2.5 sm:py-2 text-[10px] sm:text-xs text-slate-300 text-center sm:text-left transition-colors hover:bg-white/10">
                  <span className="text-[#5ba3c4] flex-shrink-0">{badge.icon}</span>
                  <span className="leading-tight">{badge.label}</span>
                </div>
              ))}
            </div>
          </div>

            {/* Navigation */}
            <div className="col-span-1 lg:col-span-3">
              <h4 className="font-bold text-white mb-4 text-[11px] tracking-widest uppercase flex items-center gap-2">
                Navigation
                <span className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
              </h4>
              <ul className="space-y-3">
                {navLinks.map(([href, label]) => {
                  const isTeam = href === TEAM_LINK;
                  const onTeamPage = isTeam && pathname === '/about';
                  return (
                    <li key={href}>
                      <Link
                        href={isTeam ? TEAM_SECTION_HREF : href}
                        // The team link positions the page itself on arrival; Next's own
                        // scroll to the top would undo it.
                        scroll={isTeam ? false : undefined}
                        onClick={
                          // Already on About, so there is no navigation to carry the request
                          // — and none would remount the page anyway. Just move down it.
                          onTeamPage
                            ? (e) => {
                                e.preventDefault();
                                scrollToTeamSection('smooth');
                              }
                            : undefined
                        }
                        className="text-slate-400 hover:text-white transition-colors duration-200 flex items-center gap-2 group text-sm"
                      >
                        <span className="w-1 h-1 rounded-full bg-[#5ba3c4] group-hover:w-2 transition-all duration-300 flex-shrink-0" />
                        {label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Connect */}
            <div className="col-span-2 sm:col-span-1 lg:col-span-4">
              <h4 className="font-bold text-white mb-4 text-[11px] tracking-widest uppercase flex items-center gap-2">
                Connect
                <span className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
              </h4>
              <div className="space-y-3">

                <a href="mailto:Partners@symplicare-ai.co.uk" className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors duration-200 group">
                  <span className="w-8 h-8 rounded-lg bg-white/6 border border-white/10 flex items-center justify-center group-hover:bg-[#5ba3c4]/20 group-hover:border-[#5ba3c4]/30 transition-all flex-shrink-0">
                    <Mail className="w-4 h-4 text-[#5ba3c4]" />
                  </span>
                  <span className="text-xs sm:text-sm break-all">Partners@symplicare-ai.co.uk</span>
                </a>

                <a href="https://www.linkedin.com/company/symplicare-ai/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors duration-200 group">
                  <span className="w-8 h-8 rounded-lg bg-white/6 border border-white/10 flex items-center justify-center group-hover:bg-[#0077b5]/20 group-hover:border-[#0077b5]/30 transition-all flex-shrink-0">
                    <svg className="w-4 h-4 text-[#5ba3c4]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                  </span>
                  <span className="text-sm">LinkedIn</span>
                </a>

                <div className="pt-1">
                  <Link href="/contact" className="btn-gradient inline-flex items-center justify-center gap-2 text-white w-full sm:w-auto px-5 py-2.5 rounded-xl text-sm font-semibold shadow-lg hover:shadow-[#5ba3c4]/30 hover:-translate-y-0.5 transition-all duration-200">
                    Get in Touch →
                  </Link>
                </div>

                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center gap-2 text-[11px] text-slate-500">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" /> GDPR Compliant Platform
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-slate-500">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#5ba3c4] flex-shrink-0" /> UK-Based Development Team
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Bottom strip */}
          <div className="border-t border-white/8 pt-6">
            <p className="text-[11px] text-slate-500 mb-4 leading-relaxed">
              <span className="font-semibold text-slate-400">Disclaimer:</span> SympliCare AI is a technology platform intended to support operational workflows in care homes. It does not provide clinical advice or replace regulatory responsibilities.
            </p>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 text-[11px] text-slate-500">
              <p>&copy; {currentYear} SympliCare AI. All rights reserved.</p>
              <div className="flex gap-5">
                <Link href="/privacy" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
                <Link href="/terms" className="hover:text-slate-300 transition-colors">Terms of Service</Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
