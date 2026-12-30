// Common skeleton of the pages with content (design D1 of redesign-docs-site-v2). They are complete strings, not
// loose pieces, so that Tailwind sees them in the source code.

/**
 * Reading column: the texts measure 720 px at most; the specimens, the tables and the interactive example (the
 * `not-prose` ones) take the width of the content.
 */
export const PAGE_BODY = "prose min-w-0 max-w-none flex-1";

/** The component page lays out its sections in a column, 56 px from one another. */
export const PAGE_SECTIONS = `${PAGE_BODY} flex flex-col gap-14`;
