'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { TEAM_SECTION_HREF } from '@/app/lib/teamSection';

/** Homepage strip link through to the full team on the About page. */
export default function MeetTheTeamLink() {
  return (
    <Link
      href={TEAM_SECTION_HREF}
      // Next scrolls to the top of the new page after the navigation commits, which would
      // undo the positioning TeamSectionScroll does on arrival.
      scroll={false}
      className="inline-flex items-center gap-2 text-sm font-semibold text-[#5ba3c4] hover:text-[#4a8ba8] dark:hover:text-[#77bdda] transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5ba3c4] focus-visible:ring-offset-2 rounded-lg px-3 py-2"
    >
      Meet the full team
      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
    </Link>
  );
}
