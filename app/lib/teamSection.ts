/**
 * Linking to the team section of the About page.
 *
 * Not /about#team: once that URL has been visited, Next's client router grafts the fragment
 * back onto later plain /about navigations, and the browser then smooth-scrolls to the
 * section — so the header's About link appears to redirect to the team. A query parameter
 * belongs to the URL rather than being remembered separately, and unlike a click handler it
 * still works if the link is followed before the page has hydrated.
 */
export const TEAM_SECTION_ID = 'team';

export const TEAM_PARAM = 'section';

/** Href for any in-app link that should open the About page on the team section. */
export const TEAM_SECTION_HREF = `/about?${TEAM_PARAM}=${TEAM_SECTION_ID}`;

/**
 * Drops a #team fragment, keeping the query. Left in place the fragment is remembered by
 * Next and grafted onto later plain /about navigations; the query is safe to leave, and
 * keeping it means the address bar still describes the page you are looking at.
 */
export function stripTeamFragment() {
  if (window.location.hash) {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }
}

/**
 * Defaults to 'instant' rather than 'auto': 'auto' defers to CSS, and this site sets
 * scroll-behavior: smooth globally, so an arrival jump would animate — and any repeat call
 * would restart the animation from wherever it had reached.
 */
export function scrollToTeamSection(behavior: ScrollBehavior = 'instant') {
  document.getElementById(TEAM_SECTION_ID)?.scrollIntoView({ behavior, block: 'start' });
}
