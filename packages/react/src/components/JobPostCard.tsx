import { ArrowUpRight, Clock, CurrencyDollarCircle, MarkerPin01 } from "@untitledui/icons";
import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { Link } from "../internal/link.js";
import { said, say } from "../internal/say.js";
import { Badge, type BadgeColor } from "./Badge.js";

export interface JobPostCardProps {
	/** The job offer. The title is the link and the whole card responds to a click. */
	href: string;
	/** `_blank` opens the link in another tab, and a screen reader says so. */
	target?: string;
	/** The job title. */
	title: ReactNode;
	/**
	 * Heading level of the title. It only changes the tag, not the look.
	 * @default 3
	 */
	headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
	/** A short summary of the job. */
	description?: ReactNode;
	/** Department, in a badge with a dot: "Design". */
	department?: ReactNode;
	/** Colour of the dot of the department. @default "blue" */
	departmentColor?: BadgeColor;
	/** Place: "Remote", "Madrid". */
	location?: ReactNode;
	/** Flag of the place in `card-details` (from `@untitledui/country-flags`). */
	flag?: ReactNode;
	/** Working hours: "Full time". */
	employment?: ReactNode;
	/** Salary, in `card-details`: "€40,000-50,000". */
	salary?: ReactNode;
	/** Above the title in `card-link`. */
	category?: ReactNode;
	/** The texts that the component brings, to replace or translate them. */
	labels?: {
		/** Text of the link of `card-link`. @default "Ver la oferta" */
		view?: string;
	};
	/**
	 * - `simple`: loose on the page, with a line on top. For a list of many.
	 * - `card-link`: a card that ends with a link to the offer.
	 * - `card-details`: a card with the place, the hours and the salary at a glance.
	 * @default "simple"
	 */
	variant?: "simple" | "card-link" | "card-details";
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/**
 * Job offer for the careers page (Figma `_Job post`, `1506:244681`): position, department, summary, place, working
 * hours and salary, in three types. In a narrow container, the label goes down under the title, like the Figma on
 * mobile.
 */
export function JobPostCard({
	href,
	target,
	title,
	headingLevel = 3,
	description,
	department,
	departmentColor = "blue",
	location,
	flag,
	employment,
	salary,
	category,
	labels,
	variant = "simple",
	className,
}: JobPostCardProps) {
	const Heading = `h${headingLevel}` as "h3";
	const card = variant !== "simple";
	const meta = [
		variant === "card-details"
			? null
			: location
				? { key: "lugar", icon: <MarkerPin01 size={20} />, text: location }
				: null,
		employment ? { key: "jornada", icon: <Clock size={20} />, text: employment } : null,
		variant === "card-details" && salary
			? { key: "sueldo", icon: <CurrencyDollarCircle size={20} />, text: salary }
			: null,
	].filter((m) => m !== null);
	const dept = department ? (
		<Badge
			size="md"
			color={variant === "card-details" ? "gray" : departmentColor}
			dot
			variant={variant === "card-details" ? "modern" : "pill"}
		>
			{department}
		</Badge>
	) : null;
	const place =
		variant === "card-details" && location ? (
			<Badge size="md" color="gray" variant="modern" flag={flag}>
				{location}
			</Badge>
		) : null;
	return (
		<article
			className={cx(
				"@container relative flex w-full flex-col gap-2 font-body wrap-break-word",
				card
					? "rounded-2xl bg-primary p-6 shadow-[inset_0_0_0_1px_var(--border-secondary)] hover:shadow-[var(--shadow-md),inset_0_0_0_1px_var(--border-secondary)]"
					: "border-t border-secondary pt-6",
				className,
			)}
		>
			<div className="flex items-start justify-between gap-4">
				<div className="flex min-w-0 flex-col gap-1">
					{variant === "card-link" && category ? (
						<p className="m-0 text-sm font-semibold text-brand-secondary">{category}</p>
					) : null}
					<div className="flex flex-wrap items-center gap-2 @max-md:flex-col @max-md:items-start">
						<Heading className="m-0 max-w-full text-md font-semibold text-primary text-balance">
							<Link
								href={href}
								target={target}
								className="text-inherit no-underline after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:shadow-focus-ring"
							>
								{title}
							</Link>
						</Heading>
						<span className="flex flex-wrap gap-2">
							{variant === "card-details" ? <span className="@md:hidden">{place}</span> : null}
							{dept}
						</span>
					</div>
				</div>
				{variant === "card-link" ? (
					<span
						aria-hidden="true"
						className="flex flex-none items-center gap-1.5 text-sm font-semibold text-brand-secondary @max-md:hidden"
					>
						{said(labels?.view ?? say("viewJob"))}
						<ArrowUpRight size={20} />
					</span>
				) : null}
				{variant === "card-details" ? <span className="@max-md:hidden">{place}</span> : null}
			</div>
			{description ? <p className="m-0 text-md text-tertiary text-pretty">{description}</p> : null}
			{meta.length ? (
				<ul className="m-0 mt-4 flex list-none flex-wrap gap-6 p-0">
					{meta.map((m) => (
						<li
							key={m.key}
							className="flex items-center gap-1.5 text-md font-medium text-tertiary"
						>
							<span aria-hidden="true" className="flex text-fg-quaternary">
								{m.icon}
							</span>
							{m.text}
						</li>
					))}
				</ul>
			) : null}
		</article>
	);
}
