import { ChevronLeft, ChevronRight, Copy01, Lock01, Plus, RefreshCw01 } from "@untitledui/icons";
import type { CSSProperties, ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { TrafficLights } from "../internal/traffic-lights.js";

export interface BrowserFrameProps {
	// Figma `Browser toolbar`, `7333:23578`
	/**
	 * Which bar the browser has.
	 * - `safari`: a full bar, with the coloured window buttons, the arrows, the address and some actions.
	 * - `minimal`: a low grey bar, with grey window buttons and the address.
	 * - `minimal-color`: the same as `minimal`, with the window buttons in colour.
	 * @default "safari"
	 */
	variant?: "safari" | "minimal" | "minimal-color";
	/**
	 * Theme of the browser: `dark` paints the frame, the bar and the content with the tokens of the dark theme even if
	 * the page is in light (the `dark-mode` class). `light`, or without it, follows the theme of the page: the tokens
	 * have no class that forces light inside a dark page.
	 */
	theme?: "light" | "dark";
	/** Address shown in the bar. @default "jotis.me" */
	url?: string;
	/** Height of the content area. */
	height?: number | string;
	/** The screen: real components, not screenshots, so that they change with the theme. */
	children?: ReactNode;
	/** Extra classes, merged with the component's own. */
	className?: string;
	/** Inline styles, merged with the component's own. */
	style?: CSSProperties;
}

/** Browser frame to show a screen of the app inside a page. Decorative except for its content. */
export function BrowserFrame({
	variant = "safari",
	theme,
	url = "jotis.me",
	height,
	children,
	className,
	style,
}: BrowserFrameProps) {
	const minimal = variant === "minimal" || variant === "minimal-color";
	const colored = variant !== "minimal";
	const address = (
		<div
			className={cx(
				"mx-auto flex min-w-0 flex-[0_1_516px] items-center justify-center gap-1.5 rounded-lg px-3 font-medium text-tertiary",
				minimal
					? "h-6 bg-primary text-xs shadow-[inset_0_0_0_1px_var(--border-secondary)]"
					: // regula-ignore TYP-003: the address of a drawn browser, not text of the interface
						"h-7 bg-secondary text-[13px] leading-[18px]",
			)}
		>
			<Lock01 size={12} />
			<span className="truncate">{url}</span>
		</div>
	);
	const nav = "flex shrink-0 items-center gap-3 @max-[560px]:hidden";
	return (
		<div
			className={cx(
				"w-full overflow-hidden rounded-xl border border-secondary bg-primary font-body shadow-xl",
				theme === "dark" && "dark-mode text-primary",
				className,
			)}
			style={style}
		>
			<div
				className={cx(
					"@container flex items-center gap-4 px-4 text-fg-quaternary shadow-[inset_0_-1px_0_var(--border-secondary)]",
					minimal ? "h-9 bg-secondary" : "h-11 bg-primary",
				)}
			>
				<TrafficLights colored={colored} />
				{minimal ? (
					<>
						{address}
						<span className="w-[52px] shrink-0" />
					</>
				) : (
					<>
						<div className={nav}>
							<ChevronLeft size={18} />
							<ChevronRight size={18} />
						</div>
						{address}
						<div className={cx(nav, "ml-auto")}>
							<RefreshCw01 size={16} />
							<Plus size={18} />
							<Copy01 size={16} />
						</div>
					</>
				)}
			</div>
			{/* Region with focus: if the screen does not fit (fixed height or a narrow width), it scrolls and it must be
			    possible to do so with the keyboard. Its name is the address in the bar */}
			<section
				aria-label={url}
				// biome-ignore lint/a11y/noNoninteractiveTabindex: the content can scroll and needs keyboard focus
				tabIndex={0}
				className="relative overflow-auto focus-visible:shadow-[inset_0_0_0_2px_var(--focus-ring)] focus-visible:outline-none"
				style={height !== undefined ? { height } : undefined}
			>
				{children}
			</section>
		</div>
	);
}
