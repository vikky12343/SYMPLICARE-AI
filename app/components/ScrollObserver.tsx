'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * ScrollObserver — adds `.in-view` class to animated elements when they
 * scroll into the viewport. Uses CSS classes (never inline styles) so
 * React hydration is never affected and there is zero mismatch.
 */
export default function ScrollObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const ANIMATED = [
      '.animate-fade-up',
      '.animate-fade-left',
      '.animate-fade-right',
      '.animate-scale-in',
    ];

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(ANIMATED.join(','))
    );

    // No IntersectionObserver support — just reveal everything immediately
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('in-view'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [pathname]);

  // Renders nothing — purely a side-effect component
  return null;
}
