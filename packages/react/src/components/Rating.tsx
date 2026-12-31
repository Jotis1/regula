import type { CSSProperties } from "react";
import { cx } from "../internal/cx.js";
import { Named } from "../internal/said.js";
import { say } from "../internal/say.js";

export type RatingColor = "yellow" | "gray" | "white";
export type RatingSize = "sm" | "md" | "lg";

export interface RatingProps {
	/** Rating, from 0 to `max`. Each star fills in steps of 10%: 4.5 is four full ones and one half full. */
	value: number;
	/**
	 * Number of stars (from 1 to 5).
	 * @default 5
	 */
	max?: number;
	/**
	 * Colour of the fill: `yellow` (the warning yellow), `gray` (the one of the text) or `white` (over a photo, as in
	 * `Testimonial`).
	 * @default "yellow"
	 */
	color?: RatingColor;
	/**
	 * Side of each star: `sm` 16 - `md` 20 - `lg` 24.
	 * @default "md"
	 */
	size?: RatingSize;
	/** Text for screen readers. @default «4,5 de 5» */
	label?: string;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

// The star of the Figma (`Star icon`, `1232:9`), in a box of 20
const STAR =
	"M9.53834 1.60996C9.70914 1.19932 10.2909 1.19932 10.4617 1.60996L12.5278 6.57744C12.5998 6.75056 12.7626 6.86885 12.9495 6.88383L18.3123 7.31376C18.7556 7.3493 18.9354 7.90256 18.5976 8.19189L14.5117 11.6919C14.3693 11.8139 14.3071 12.0053 14.3506 12.1876L15.5989 17.4208C15.7021 17.8534 15.2315 18.1954 14.8519 17.9635L10.2606 15.1592C10.1006 15.0615 9.89938 15.0615 9.73937 15.1592L5.14806 17.9635C4.76851 18.1954 4.29788 17.8534 4.40108 17.4208L5.64939 12.1876C5.69289 12.0053 5.6307 11.8139 5.48831 11.6919L1.40241 8.19189C1.06464 7.90256 1.24441 7.3493 1.68773 7.31376L7.05054 6.88383C7.23744 6.86885 7.40024 6.75056 7.47225 6.57744L9.53834 1.60996Z";
const SIDE: Record<RatingSize, number> = { sm: 16, md: 20, lg: 24 };
const FILL: Record<RatingColor, string> = {
	yellow: "var(--fg-warning-secondary)",
	gray: "var(--fg-primary)",
	white: "var(--fg-white)",
};
const EMPTY: Record<RatingColor, string> = {
	yellow: "var(--bg-tertiary)",
	gray: "var(--bg-tertiary)",
	// Over a photo the gray of the page is almost white in the light theme, as the full ones
	white: "color-mix(in srgb, var(--fg-white) 30%, transparent)",
};

const inWords = (value: number, max: number) => say("rating", Math.round(value * 10) / 10, max);

/** «4,5 de 5»: the number with a decimal comma, as it is read in Spanish. */
export function ratingLabel(value: number, max = 5): string {
	return inWords(value, max).es;
}

/**
 * Star rating (Figma `Star icon`, `1232:9`): each one filled from 0 to 100% in steps of 10, in yellow or gray. It is an
 * image with its value: screen readers announce «4,5 de 5».
 */
export function Rating({ value, max = 5, color = "yellow", size = "md", label, className }: RatingProps) {
	const count = Math.max(1, Math.min(5, Math.round(max)));
	// An average without reviews is `NaN`
	const v = Math.max(0, Math.min(count, value || 0));
	const side = SIDE[size];
	return (
		<Named
			as="span"
			role="img"
			aria-label={label ?? inWords(v, count)}
			className={cx("inline-flex shrink-0", size === "sm" ? "gap-0.5" : "gap-1", className)}
		>
			{Array.from({ length: count }, (_, i) => {
				// Steps of 10%, like the eleven variants of the Figma
				const fill = Math.round(Math.max(0, Math.min(1, v - i)) * 10) * 10;
				const clip: CSSProperties | undefined =
					fill > 0 && fill < 100 ? { clipPath: `inset(0 ${100 - fill}% 0 0)` } : undefined;
				return (
					<svg
						// biome-ignore lint/suspicious/noArrayIndexKey: the stars do not change order
						key={i}
						width={side}
						height={side}
						viewBox="0 0 20 20"
						aria-hidden="true"
						data-fill={fill}
						className="flex-none"
					>
						<path d={STAR} fill={EMPTY[color]} />
						{fill > 0 ? <path d={STAR} fill={FILL[color]} style={clip} /> : null}
					</svg>
				);
			})}
		</Named>
	);
}
