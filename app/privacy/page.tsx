import Link from 'next/link';

const sections = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: 'Information We Collect',
    body: 'We collect contact details submitted through our website — such as name, email address, and enquiry information — solely to respond to requests and support early-access conversations. We do not collect data through cookies or tracking scripts.',
    accent: 'from-[#5ba3c4] to-[#4a8bad]',
    bg: 'bg-[#f0f9fc] dark:bg-[#0f172a]/30',
    border: 'border-[#c8e7f0] dark:border-white/10',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: 'How We Use Information',
    body: 'We use submitted information to communicate with you, improve our services, and provide relevant updates about SympliCare AI. We do not sell, trade, or rent personal information to third parties under any circumstances.',
    accent: 'from-[#5b5bde] to-[#3d3d9f]',
    bg: 'bg-[#eef2ff] dark:bg-[#0f172a]/30',
    border: 'border-[#c7d2fe] dark:border-white/10',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    title: 'Data Security',
    body: 'We apply reasonable technical and organisational measures to protect your information from unauthorised access, disclosure, or misuse. All data transmissions are encrypted via HTTPS and our platform is GDPR-compliant.',
    accent: 'from-[#10b981] to-[#059669]',
    bg: 'bg-[#ecfdf5] dark:bg-[#0f172a]/30',
    border: 'border-[#a7f3d0] dark:border-white/10',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    title: 'Your Rights',
    body: 'Under GDPR, you have the right to access, correct, or request deletion of your personal information at any time. You may also withdraw consent or request data portability. Contact us at Partners@symplicare-ai.co.uk to exercise any of these rights.',
    accent: 'from-[#d16ba0] to-[#b14d80]',
    bg: 'bg-[#fdf2f8] dark:bg-[#0f172a]/30',
    border: 'border-[#f5c6e3] dark:border-white/10',
  },
];

export default function PrivacyPage() {
  return (
    <div className="w-full bg-white dark:bg-[#090d16] transition-colors duration-300">
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-br from-[#0f172a] via-[#0c2340] to-[#1e1b4b] overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-[#5ba3c4]/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-[#d16ba0]/10 blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 text-sm text-white/80 mb-6 backdrop-blur-sm">
            🔒 Data Privacy
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
            Privacy <span className="gradient-text">Policy</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            How SympliCare AI handles your information responsibly, transparently, and in full compliance with UK GDPR.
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

          {/* Contact strip */}
          <div className="bg-gradient-to-br from-[#f0f9fc] via-white to-[#eef2ff] dark:from-[#0f172a]/30 dark:via-[#090d16] dark:to-[#0f172a]/30 border border-[#c8e7f0] dark:border-white/10 rounded-2xl p-8 text-center transition-colors duration-300">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Questions About Your Data?</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6 text-[15px] leading-relaxed">
              Our team is happy to answer any privacy-related questions or process a data request within 30 days.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="mailto:Partners@symplicare-ai.co.uk" className="btn-gradient text-white px-7 py-3 rounded-xl font-semibold text-sm shadow-lg inline-flex items-center justify-center gap-2 max-w-full overflow-hidden text-ellipsis">
                <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                Partners@symplicare-ai.co.uk
              </a>
              <Link href="/" className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 px-7 py-3 rounded-xl font-semibold text-sm hover:border-[#5ba3c4] hover:text-[#5ba3c4] transition-all inline-flex items-center justify-center gap-2">
                ← Back to Home
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
