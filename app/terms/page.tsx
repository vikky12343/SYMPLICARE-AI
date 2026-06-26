import Link from 'next/link';

const sections = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: 'Website Use',
    body: 'By accessing and using this website, you agree to use it lawfully and respectfully. All content is provided for general informational purposes and does not constitute professional advice of any kind.',
    accent: 'from-[#5ba3c4] to-[#4a8bad]',
    bg: 'bg-[#f0f9fc] dark:bg-[#0f172a]/30',
    border: 'border-[#c8e7f0] dark:border-white/10',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'No Clinical Advice',
    body: 'SympliCare AI is an operational management platform. It does not provide clinical advice, medical guidance, or replace any professional regulatory responsibilities applicable to care home operators.',
    accent: 'from-[#5b5bde] to-[#3d3d9f]',
    bg: 'bg-[#eef2ff] dark:bg-[#0f172a]/30',
    border: 'border-[#c7d2fe] dark:border-white/10',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
      </svg>
    ),
    title: 'Intellectual Property',
    body: 'All branding, visuals, written content, and website design are owned by SympliCare AI unless otherwise stated. Content may not be reproduced, distributed, or reused without prior written permission.',
    accent: 'from-[#d16ba0] to-[#b14d80]',
    bg: 'bg-[#fdf2f8] dark:bg-[#0f172a]/30',
    border: 'border-[#f5c6e3] dark:border-white/10',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Contact Us',
    body: 'For any terms-related enquiries, questions about acceptable use, or to report concerns, please contact our team directly at Partners@symplicare-ai.co.uk. We aim to respond within 2 business days.',
    accent: 'from-[#10b981] to-[#059669]',
    bg: 'bg-[#ecfdf5] dark:bg-[#0f172a]/30',
    border: 'border-[#a7f3d0] dark:border-white/10',
  },
];

export default function TermsPage() {
  return (
    <div className="w-full bg-white dark:bg-[#090d16] transition-colors duration-300">
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-br from-[#0f172a] via-[#0c2340] to-[#1e1b4b] overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-[#5ba3c4]/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-[#d16ba0]/10 blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 text-sm text-white/80 mb-6 backdrop-blur-sm">
            📄 Legal
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
            Terms of <span className="gradient-text">Service</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Simple, clear terms for using the SympliCare AI website and understanding our commitments to you.
          </p>
          <div className="flex items-center justify-center gap-2 mt-6 text-sm text-slate-500">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Last updated: April 2026
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {sections.map((s, i) => (
              <div key={i} className={`relative ${s.bg} border ${s.border} rounded-2xl p-7 overflow-hidden hover:shadow-md transition-shadow duration-300`}>
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${s.accent} rounded-t-2xl`} />
                <div className={`inline-flex items-center justify-center w-10 h-10 bg-gradient-to-br ${s.accent} text-white rounded-xl mb-4 shadow-md`}>
                  {s.icon}
                </div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-3">{s.title}</h2>
                <p className="text-[15px] text-slate-600 dark:text-slate-400 leading-7">{s.body}</p>
              </div>
            ))}
          </div>

          {/* Disclaimer strip */}
          <div className="bg-gradient-to-br from-[#f0f9fc] via-white to-[#eef2ff] dark:from-[#0f172a]/30 dark:via-[#090d16] dark:to-[#0f172a]/30 border border-[#c8e7f0] dark:border-white/10 rounded-2xl p-8 text-center transition-colors duration-300">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Need Clarification?</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6 text-[15px] leading-relaxed">
              If you have any questions about these terms or how they apply to your use of SympliCare AI, reach out to us directly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="mailto:Partners@symplicare-ai.co.uk" className="btn-gradient text-white px-7 py-3 rounded-xl font-semibold text-sm shadow-lg inline-flex items-center justify-center gap-2 max-w-full overflow-hidden text-ellipsis">
                <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                Partners@symplicare-ai.co.uk
              </a>
              <Link href="/privacy" className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 px-7 py-3 rounded-xl font-semibold text-sm hover:border-[#5ba3c4] hover:text-[#5ba3c4] transition-all inline-flex items-center justify-center gap-2">
                View Privacy Policy →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
