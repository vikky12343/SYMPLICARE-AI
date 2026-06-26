'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/careers', label: 'Careers' },
];

export default function Header() {
  const pathname = usePathname();
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  // Sync state with DOM on mount and observe changes in real-time
  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    setTheme(isDark ? 'dark' : 'light');

    const observer = new MutationObserver(() => {
      const currentlyDark = document.documentElement.classList.contains('dark');
      setTheme(currentlyDark ? 'dark' : 'light');
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    if (document.documentElement.classList.contains('dark')) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }
  };

  return (
    <header className="hidden md:flex items-center border-b border-slate-200/50 dark:border-white/10 bg-white/95 dark:bg-[#0f172a]/95 backdrop-blur-md sticky top-0 z-50 shadow-sm transition-colors duration-300">
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 py-2.5 flex items-center justify-between w-full">
        {/* Skip to main content link for accessibility */}
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-slate-900 focus:text-white focus:px-5 focus:py-3 focus:rounded-xl focus:shadow-2xl focus:border focus:border-white/10 focus:outline-none focus:ring-2 focus:ring-[#5ba3c4] transition-all">
          Skip to main content
        </a>

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5ba3c4] focus-visible:ring-offset-2 rounded-xl p-1">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#5ba3c4] to-[#5b5bde] flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
            <Image src="/logo2.jpeg" alt="SympliCare AI Logo" width={40} height={40} className="rounded-xl w-full h-full object-cover" />
          </div>
          <span className="font-bold text-slate-950 dark:text-white text-base tracking-tight transition-colors">
            SympliCare <span className="gradient-text font-black">AI</span>
          </span>
        </Link>

        {/* Nav links */}
        <div className="flex items-center gap-1.5">
          {navLinks.map(({ href, label }) => {
            const isActive = pathname === href || (href !== '/' && pathname.startsWith(href));
            return (
              <Link
                key={href}
                href={href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative text-sm font-medium px-3 py-2 rounded-lg transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5ba3c4] focus-visible:ring-offset-2
                  ${isActive
                    ? 'text-slate-950 bg-slate-100/85 dark:text-white dark:bg-white/10'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100/50 dark:hover:bg-white/5'
                  }`}
              >
                {label}
                {/* Active underline bar */}
                <span
                  className={`absolute bottom-1 left-3 right-3 h-0.5 bg-gradient-to-r from-[#5ba3c4] to-[#d16ba0] rounded-full transition-transform origin-left
                    ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
                />
              </Link>
            );
          })}

          {/* Theme Switcher Button */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100/80 dark:hover:bg-white/5 active:scale-90 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5ba3c4] focus-visible:ring-offset-2 ml-1 cursor-pointer"
            aria-label={theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? (
              <Sun className="w-5 h-5 text-amber-400 hover:rotate-45 transition-transform duration-500" />
            ) : (
              <Moon className="w-5 h-5 text-slate-600 hover:-rotate-12 transition-transform duration-500" />
            )}
          </button>

          <Link
            href="/contact"
            className="btn-gradient text-white px-6 py-2.5 rounded-lg text-sm font-semibold shadow-md ml-2 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5ba3c4] focus-visible:ring-offset-2 hover:-translate-y-0.5 active:scale-95 transition-all"
          >
            Get in Touch
          </Link>
        </div>
      </nav>
    </header>
  );
}
