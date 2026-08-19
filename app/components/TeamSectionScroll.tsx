'use client';

import { useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  TEAM_PARAM,
  TEAM_SECTION_ID,
  scrollToTeamSection,
  stripTeamFragment,
} from '@/app/lib/teamSection';

/** Only the first mount in a document can be a cold load of a shared /about#team link. */
let isFirstMount = true;

/** How long to keep re-asserting the arrival position, and how often, in ms. */
const HOLD_DURATION = 1200;
const HOLD_INTERVAL = 50;

/**
 * Positions the About page on arrival: on the team section when the URL asks for it,
 * at the top otherwise.
 *
 * Both halves have to be driven manually. Left alone, the browser replays whatever scroll it
 * last associated with /about — which, once anyone has visited the team section, is the team
 * section, so the header's About link looks like it redirects there. And on a cold
 * /about#team load the page's smooth-scroll races the images loading above the section and
 * overshoots it.
 *
 * The position is re-asserted for a short window rather than set once, because the things it
 * competes with all land at unpredictable times: Next's own scroll handling after the
 * navigation commits, the browser's restore, and images above the fold resizing the page as
 * they load. Any real interaction from the visitor ends the hold immediately.
 */
export default function TeamSectionScroll() {
  const wantsTeam = useSearchParams().get(TEAM_PARAM) === TEAM_SECTION_ID;

  useEffect(() => {
    // A fragment is only trusted on the document's first mount: after that it may be one
    // Next has grafted onto a plain /about navigation rather than one the visitor asked for.
    const openOnTeam = wantsTeam || (isFirstMount && window.location.hash.includes(TEAM_SECTION_ID));
    const settle = openOnTeam
      ? () => scrollToTeamSection()
      : () => window.scrollTo({ top: 0, behavior: 'instant' });

    // A timer rather than requestAnimationFrame, which the browser throttles to a crawl
    // whenever the tab is not in the foreground.
    let released = false;
    const deadline = Date.now() + HOLD_DURATION;

    const release = () => {
      if (released) return;
      released = true;
      clearInterval(ticker);
      // Retire the cold-load allowance only now, once both of React's dev mounts have run.
      isFirstMount = false;
      stripTeamFragment();
    };

    const ticker = setInterval(() => {
      settle();
      if (Date.now() >= deadline) release();
    }, HOLD_INTERVAL);

    settle();

    const interactions = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const;
    interactions.forEach((event) =>
      window.addEventListener(event, release, { passive: true, once: true }),
    );

    return () => {
      clearInterval(ticker);
      released = true;
      interactions.forEach((event) => window.removeEventListener(event, release));
    };
  }, [wantsTeam]);

  return null;
}
