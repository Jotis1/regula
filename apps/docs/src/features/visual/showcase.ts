// Frame of the screenshot of each card in /components/ (change adopt-untitled-ui-icons). A module without React or
// Astro: the capture page, the script that photographs it, the card and the tests read it.

/** The frame of the screenshot, in CSS px: 16/10, which both the widest and the narrowest card are seen with. */
export const SHOWCASE_BOX = { width: 640, height: 400 } as const;

/** Part of the frame that the sample takes up when it is fitted: the rest is air around it. */
export const SHOWCASE_FILL = 0.74;

/** The most a small sample is enlarged (a button) and the least a large one is shrunk (a table). */
export const SHOWCASE_SCALE = { min: 0.3, max: 2.4 } as const;

/** Density of the screenshot: 2× so that the text reads sharp on dense screens. */
export const SHOWCASE_DENSITY = 2;

/**
 * Side of the image that is saved, in px: the reduced screenshot; with the widest card (about 380px of CSS) at 2× it is
 * more than enough.
 */
export const SHOWCASE_IMAGE = { width: 800, height: 500 } as const;

/** Quality and effort of the WebP compression. */
export const SHOWCASE_WEBP = { quality: 80, effort: 6 } as const;

/** Maximum weights, in bytes: per image and of all of them together (a test watches them). */
export const SHOWCASE_MAX_BYTES = { each: 45 * 1024, total: 7 * 1024 * 1024 } as const;

export type ShowcaseTheme = "light" | "dark";

/** File name of a component's screenshot in a theme (`button-light.webp`). */
export const showcaseFile = (slug: string, theme: ShowcaseTheme) => `${slug}-${theme}.webp`;

/**
 * The scale with which a sample of `width`×`height` px takes up `SHOWCASE_FILL` of the frame, between the minimum and
 * the maximum. The same sum that the capture page does in the browser.
 */
export function fitScale(width: number, height: number): number {
	const s = Math.min(
		(SHOWCASE_BOX.width * SHOWCASE_FILL) / width,
		(SHOWCASE_BOX.height * SHOWCASE_FILL) / height,
	);
	return Math.min(SHOWCASE_SCALE.max, Math.max(SHOWCASE_SCALE.min, s));
}
