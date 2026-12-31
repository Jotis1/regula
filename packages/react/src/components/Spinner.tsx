import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { said, say } from "../internal/say.js";

export type SpinnerSize = "sm" | "md" | "lg" | "xl";
export type SpinnerVariant = "line-simple" | "line-spinner" | "dot-circle";

export interface SpinnerProps {
	/** Diameter: `sm` 32 - `md` 48 - `lg` 56 - `xl` 64. */
	size?: SpinnerSize;
	/**
	 * What spins.
	 * - `line-simple`: a short arc over a grey ring. The usual one.
	 * - `line-spinner`: a long arc, with no ring behind.
	 * - `dot-circle`: a circle of dots that fade away.
	 * @default "line-simple"
	 */
	variant?: SpinnerVariant;
	/** Text under the circle. By default, "Cargando…"; `false` leaves it only for screen readers. */
	label?: ReactNode | false;
	/** Text for screen readers when `label` is `false`, to replace it. */
	labels?: { loading?: string };
	/** Extra classes, merged with the component's own. */
	className?: string;
}

const PX: Record<SpinnerSize, number> = { sm: 32, md: 48, lg: 56, xl: 64 };
/** Dots of `dot-circle` and the opacity of the last one: they fade like the conic gradient of the Figma. */
const DOTS = 16;
const LAST_DOT_OPACITY = 0.08;
/** Arc of `line-spinner`: from the Figma (node 1196:283), about 216° of the circumference. */
const LONG_ARC = 0.6;

/** Circular loading indicator for waits of more than one second with no known shape. */
export function Spinner({ size = "md", variant = "line-simple", label, labels, className }: SpinnerProps) {
	const px = PX[size];
	const stroke = px <= 32 ? 4 : 6;
	const r = (px - stroke) / 2;
	const c = px / 2;
	const circumference = 2 * Math.PI * r;
	return (
		<div
			role="status"
			aria-live="polite"
			className={cx("inline-flex flex-col items-center gap-4 font-body", className)}
		>
			{/* With reduced motion it keeps spinning, but three times slower: it shows that something is happening */}
			<svg
				width={px}
				height={px}
				viewBox={`0 0 ${px} ${px}`}
				aria-hidden="true"
				className="animate-spin motion-reduce:animate-[spin_3s_linear_infinite]"
			>
				{variant === "dot-circle" ? (
					Array.from({ length: DOTS }, (_, i) => {
						// It starts at the top left, like the Figma, and goes on clockwise
						const angle = ((225 + (i * 360) / DOTS) * Math.PI) / 180;
						return (
							<circle
								// biome-ignore lint/suspicious/noArrayIndexKey: fixed positions
								key={i}
								cx={c + r * Math.cos(angle)}
								cy={c + r * Math.sin(angle)}
								r={stroke / 2}
								opacity={1 - ((1 - LAST_DOT_OPACITY) * i) / (DOTS - 1)}
								className="fill-fg-brand-primary"
							/>
						);
					})
				) : (
					<>
						{variant === "line-simple" && (
							<circle
								cx={c}
								cy={c}
								r={r}
								fill="none"
								strokeWidth={stroke}
								className="stroke-(color:--bg-tertiary)"
							/>
						)}
						<circle
							cx={c}
							cy={c}
							r={r}
							fill="none"
							strokeWidth={stroke}
							strokeLinecap="round"
							strokeDasharray={`${circumference * (variant === "line-spinner" ? LONG_ARC : 0.25)} ${circumference}`}
							className="stroke-fg-brand-primary"
						/>
					</>
				)}
			</svg>
			{label === false ? (
				<span className="sr-only">{said(labels?.loading ?? say("loading"))}</span>
			) : (
				<span className="text-sm font-medium text-secondary">
					{said(label ?? labels?.loading ?? say("loading"))}
				</span>
			)}
		</div>
	);
}
