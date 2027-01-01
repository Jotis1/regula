import { ArrowLeft, ArrowRight } from "@untitledui/icons";
import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { PHOTO_FILL } from "../internal/photo.js";
import { Named } from "../internal/said.js";
import { say } from "../internal/say.js";
import { Rating } from "./Rating.js";

export interface TestimonialProps {
	/** The quote, without quotation marks: the component adds them. */
	quote?: ReactNode;
	/** Who gave the testimonial. */
	name: ReactNode;
	/** Job title and company: "Designer, Capas". */
	role?: ReactNode;
	/** Second line: "Web design agency". */
	company?: ReactNode;
	/** Stars, from 0 to 5. Without it, there are no stars. */
	rating?: number;
	/** The background photo (a node; if it is decorative, with `alt=""`). */
	image?: ReactNode;
	/**
	 * Where the glass panel with the quote sits on the photo.
	 * - `floating`: apart from the edges, with rounded corners.
	 * - `full`: from side to side, against the bottom edge.
	 * @default "floating"
	 */
	variant?: "floating" | "full";
	/** `sm` small text and stars - `md` the big quote. @default "md" */
	size?: "sm" | "md";
	/** Called when the previous arrow is pressed, for a carousel of your own. Without it, that arrow does not show. */
	onPrevious?: () => void;
	/** Called when the next arrow is pressed. Without it, that arrow does not show. */
	onNext?: () => void;
	/** Accessible names of the arrows, to translate. */
	labels?: { previous?: string; next?: string };
	/** Extra classes, merged with the component's own. */
	className?: string;
}

const ARROW =
	"inline-flex cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-white shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--fg-white)_50%,transparent)] outline-none transition-colors hover:bg-overlay/40 focus-visible:shadow-focus-ring";

/**
 * Testimonial over a photo (Figma `_Quote image bottom panel`, `1376:1163`): a glass panel at the bottom with the
 * quote, the stars, the name, the job title and, if you pass them, the arrows. Floating or at full width, in two sizes.
 */
export function Testimonial({
	quote,
	name,
	role,
	company,
	rating,
	image,
	variant = "floating",
	size = "md",
	onPrevious,
	onNext,
	labels,
	className,
}: TestimonialProps) {
	const md = size === "md";
	const stars =
		rating !== undefined ? <Rating value={rating} color="white" size={md ? "md" : "sm"} /> : null;
	const person = (
		<div className="flex min-w-0 flex-col gap-1">
			<p
				className={cx(
					"m-0 font-display font-semibold text-white",
					md ? "text-display-xs" : "text-xl",
				)}
			>
				{name}
			</p>
			{role ? <p className="m-0 text-md font-semibold text-white">{role}</p> : null}
			{company ? <p className="m-0 text-sm font-medium text-white">{company}</p> : null}
		</div>
	);
	const arrows =
		onPrevious || onNext ? (
			<div className="flex gap-4">
				{onPrevious ? (
					<Named
						as="button"
						type="button"
						aria-label={labels?.previous ?? say("previousTestimonial")}
						onClick={onPrevious}
						className={cx(ARROW, md ? "size-12" : "size-10")}
					>
						<ArrowLeft size={md ? 24 : 20} />
					</Named>
				) : null}
				{onNext ? (
					<Named
						as="button"
						type="button"
						aria-label={labels?.next ?? say("nextTestimonial")}
						onClick={onNext}
						className={cx(ARROW, md ? "size-12" : "size-10")}
					>
						<ArrowRight size={md ? 24 : 20} />
					</Named>
				) : null}
			</div>
		) : null;
	return (
		<figure
			className={cx(
				"@container relative m-0 flex min-h-[420px] w-full flex-col justify-end overflow-hidden font-body wrap-break-word",
				variant === "floating" ? "p-4 @md:p-6" : "",
				className,
			)}
		>
			<div className={cx("absolute inset-0 bg-tertiary", PHOTO_FILL)}>{image}</div>
			<div
				className={cx(
					"relative flex flex-col gap-6 bg-overlay/60 p-5 backdrop-blur-md @md:p-6",
					variant === "floating"
						? "rounded-2xl shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--fg-white)_30%,transparent)]"
						: "shadow-[inset_0_1px_0_color-mix(in_srgb,var(--fg-white)_30%,transparent)]",
				)}
			>
				{md ? null : stars}
				{quote ? (
					<blockquote
						className={cx(
							"m-0 font-semibold text-white text-pretty",
							md ? "font-display text-display-xs @max-md:text-xl" : "text-lg",
						)}
					>
						“{quote}”
					</blockquote>
				) : null}
				<figcaption className="flex flex-wrap items-end justify-between gap-4">
					{person}
					{md ? (
						<div className="flex flex-col items-end gap-4">
							{stars}
							{arrows}
						</div>
					) : (
						arrows
					)}
				</figcaption>
			</div>
		</figure>
	);
}
