/**
 * Thin border of a photo (COL-010), for the box that wraps it: without it, a light photo blends into the page. It goes
 * inwards, to take no space, and `alpha-black-10` is already white in dark.
 */
export const PHOTO =
	"[&>img]:rounded-[inherit] [&>img]:outline-1 [&>img]:-outline-offset-1 [&>img]:outline-[var(--alpha-black-10)]";

/**
 * A photo that fills its frame: an `<img>`, the image of Next.js, or the one of Astro, which comes inside a `<picture>`
 * and, as it is passed in a slot, inside an element of Astro too.
 */
export const PHOTO_FILL =
	"[&_img]:size-full [&_img]:rounded-[inherit] [&_img]:object-cover [&_img]:outline-1 [&_img]:-outline-offset-1 [&_img]:outline-[var(--alpha-black-10)] [&_:is(picture,astro-slot,astro-static-slot)]:contents [&_:is(picture,astro-slot,astro-static-slot)]:rounded-[inherit]";
