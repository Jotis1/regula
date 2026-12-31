import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { FillingLines } from "../internal/filling-lines.js";
import { Named } from "../internal/said.js";
import { said, say } from "../internal/say.js";

export type PaginationDotsVariant = "dot" | "line";
export type PaginationDotsSize = "md" | "lg";

/** The texts that the component brings, to replace or translate them. */
export interface PaginationDotsLabels {
	/** Text only for screen readers of the indicator without buttons: "2 de 5". */
	pageOf: (n: number, total: number) => string;
	/** Name of each button: "Ir a la página 2 de 5". */
	goTo: (n: number, total: number) => string;
}

export interface PaginationDotsProps {
	/** How many pages there are. */
	total: number;
	/** The current page, from 1. */
	current: number;
	/** With it, each dot is a button that goes to that page. Without it, it is only an indicator. */
	onChange?: (page: number) => void;
	/**
	 * The shape of each mark.
	 * - `dot`: small dots.
	 * - `line`: short bars, which can fill up with time (`fillMs`).
	 * @default "dot"
	 */
	variant?: PaginationDotsVariant;
	/**
	 * `md` (8px dot) or `lg` (10px).
	 * @default "md"
	 */
	size?: PaginationDotsSize;
	/**
	 * With `variant="line"` and `onChange`: the milliseconds that the current line takes to fill. The ones before it stay
	 * full. Give the user a way to
	 * stop it (`paused`).
	 */
	fillMs?: number;
	/** The current line is full: the moment to go to the next page, or to stop at the last one. */
	onFilled?: () => void;
	/** Holds the filling where it is. */
	paused?: boolean;
	/** On a pill of the background colour (`bg-primary`), to put it over an image. */
	framed?: boolean;
	/** Texts for assistive technology, to translate. */
	labels?: Partial<PaginationDotsLabels>;
	/** Name of the group of buttons ("Slides"). */
	"aria-label"?: string;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

// Sizes of the Figma (nodes 1111:1 and 1111:38): dot of 8 or 10px with a gap of 12 or 16; dash 44px long
const MARK: Record<PaginationDotsVariant, Record<PaginationDotsSize, string>> = {
	dot: { md: "size-2", lg: "size-2.5" },
	line: { md: "h-2 w-11", lg: "h-2.5 w-11" },
};
const GAP: Record<PaginationDotsVariant, Record<PaginationDotsSize, string>> = {
	dot: { md: "gap-3", lg: "gap-4" },
	line: { md: "gap-2", lg: "gap-2.5" },
};
// From one mark to the next: its size and its gap
const STEP: Record<PaginationDotsVariant, Record<PaginationDotsSize, number>> = {
	dot: { md: 20, lg: 26 },
	line: { md: 52, lg: 54 },
};
// What the mark lacks to be 24 px on each side
const AREA: Record<PaginationDotsVariant, Record<PaginationDotsSize, string>> = {
	dot: { md: "before:-inset-2", lg: "before:-inset-[7px]" },
	line: { md: "before:-inset-x-1 before:-inset-y-2", lg: "before:-inset-x-1 before:-inset-y-[7px]" },
};
const FRAME: Record<PaginationDotsSize, string> = { md: "p-2", lg: "p-3" };

/** Dots or dashes that say which page or slide you are on, and lead to another one if they get `onChange`. */
export function PaginationDots({
	total,
	current,
	onChange,
	variant = "dot",
	size = "md",
	fillMs,
	onFilled,
	paused = false,
	framed,
	labels,
	"aria-label": ariaLabel,
	className,
}: PaginationDotsProps) {
	const n = Math.max(0, Math.floor(total));
	const at = Math.max(1, Math.min(n, Math.floor(current)));
	// Dots to press need an area of 24 px each, and the smallest ones are too close
	const wide = !!onChange && variant === "dot" && size === "md";
	const shape = cx("block flex-none rounded-full", MARK[variant][size]);
	const frame = cx(
		"relative inline-flex items-center rounded-full font-body",
		wide ? "gap-4" : GAP[variant][size],
		framed && ["bg-primary", FRAME[size]],
		className,
	);
	const fills = variant === "line" && fillMs !== undefined && fillMs > 0;
	const pages = Array.from({ length: n }, (_, i) => i + 1);
	// One mark that travels, over the grey ones (STA-003)
	const mark = n ? (
		<span
			aria-hidden="true"
			data-mark
			className={cx(
				shape,
				"pointer-events-none absolute bg-brand-solid motion-safe:transition-[inset-inline-start] motion-safe:duration-200 motion-safe:ease-[cubic-bezier(.2,.7,.2,1)]",
			)}
			style={{
				insetInlineStart:
					(framed ? (size === "lg" ? 12 : 8) : 0) + (at - 1) * (wide ? 24 : STEP[variant][size]),
			}}
		/>
	) : null;

	if (!onChange)
		return (
			<div className={frame}>
				<span className="sr-only">{said(labels?.pageOf?.(at, n) ?? say("pageOf", at, n))}</span>
				{pages.map((p) => (
					<span key={p} aria-hidden="true" className={cx(shape, "bg-quaternary")} />
				))}
				{mark}
			</div>
		);

	const button = (p: number, fill?: ReactNode) => (
		<Named
			as="button"
			key={p}
			type="button"
			aria-label={labels?.goTo?.(p, n) ?? say("goToPage", p, n)}
			aria-current={p === at ? "true" : undefined}
			onClick={() => onChange(p)}
			// The button is the size of the dot; the press area is larger (`before`)
			className={cx(
				shape,
				"relative cursor-pointer border-0 bg-quaternary p-0 transition-colors duration-100 before:absolute before:content-[''] focus-visible:shadow-focus-ring focus-visible:outline-none",
				AREA[variant][size],
				p !== at && "hover:bg-fg-quaternary",
			)}
		>
			{fill}
		</Named>
	);

	return (
		// biome-ignore lint/a11y/useSemanticElements: a group of buttons with a name; a <fieldset> would paint a form frame
		<div role="group" aria-label={ariaLabel} className={frame}>
			{fills ? (
				<FillingLines total={n} at={at} fillMs={fillMs} paused={paused} onFilled={onFilled}>
					{button}
				</FillingLines>
			) : (
				<>
					{pages.map((p) => button(p))}
					{mark}
				</>
			)}
		</div>
	);
}
