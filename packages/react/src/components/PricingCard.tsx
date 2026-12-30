import { Zap } from "@untitledui/icons";
import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import type { IconProp } from "../internal/icon.js";
import { Badge } from "./Badge.js";
import { BadgeGroup } from "./BadgeGroup.js";
import type { CheckIconColor, CheckIconVariant } from "./CheckIcon.js";
import { CheckItem } from "./CheckItem.js";
import { FeaturedIcon } from "./FeaturedIcon.js";

export type PricingCardVariant =
	| "icon"
	| "call-out"
	| "icon-offset"
	| "dual-check-items"
	| "badge"
	| "badge-group"
	| "dual-action"
	| "banner"
	| "primary-simple"
	| "primary-icon";

export interface PricingCardProps {
	// The ten types of the Figma
	/**
	 * What stands out in the card, and where the buttons go. Unless it says otherwise, centred and with the buttons below.
	 * - `icon`: a round icon above the name, and the buttons in a grey foot.
	 * - `call-out`: the price first, and a short note (`callout`) above the corner of the card.
	 * - `icon-offset`: a square icon that sticks out of the top edge.
	 * - `dual-check-items`: a wide card, with the name and the price at the sides and the features in two columns.
	 * - `badge`: the name of the plan in a badge, and the buttons above the features.
	 * - `badge-group`: the name of the plan in a badge, next to the text of `badge`.
	 * - `dual-action`: aligned to the left, with the buttons above the features.
	 * - `banner`: a band of the brand colour across the top, with the text of `banner`.
	 * - `primary-simple`: a card with a tint of the brand colour and no border, with the price first.
	 * - `primary-icon`: the same tinted card, with a round icon above the price.
	 * @default "icon"
	 */
	variant?: PricingCardVariant;
	/** The plan: "Basic". */
	name: ReactNode;
	/**
	 * Heading level of the plan name. It only changes the tag, not the look.
	 * @default 3
	 */
	headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
	/** "10 €/month", or the figure alone with `period`. */
	price: ReactNode;
	/** After the figure, small: "per month". */
	period?: ReactNode;
	/** A short line under the plan name or under the price, depending on `variant`. */
	description?: ReactNode;
	/** Badge next to the plan: "Popular". It only shows in `dual-check-items`, `badge-group` and `dual-action`. */
	badge?: ReactNode;
	/** Icon of the plan in `icon`, `icon-offset` and `primary-icon`. @default "zap" */
	icon?: IconProp;
	/** What it includes, one line per item. */
	features: ReactNode[];
	/** Title above the list: "Features". */
	featuresTitle?: ReactNode;
	/** Text above the list of features. */
	featuresDescription?: ReactNode;
	/** The buttons, at full width. */
	actions: ReactNode;
	/** The band of `banner`: "The most popular plan". */
	banner?: ReactNode;
	/** The note of `call-out`, above on the right: "The most popular!". */
	callout?: ReactNode;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

// Estilo de los checks por tipo, como el Figma
const CHECKS: Record<PricingCardVariant, { type: CheckIconVariant; color: CheckIconColor }> = {
	icon: { type: "default", color: "brand" },
	"call-out": { type: "default", color: "success" },
	"icon-offset": { type: "line", color: "brand" },
	"dual-check-items": { type: "default", color: "success" },
	badge: { type: "line", color: "success" },
	"badge-group": { type: "line", color: "brand" },
	"dual-action": { type: "line", color: "brand" },
	banner: { type: "line", color: "success" },
	"primary-simple": { type: "filled", color: "brand" },
	"primary-icon": { type: "filled", color: "brand" },
};

/**
 * Tarjeta de un plan de precios (Figma `_Pricing tier card`, `1346:182709`): el plan, la cifra, lo que incluye y los
 * botones, en diez tipos. Se encoge con su contenedor; en `dual-check-items`, la lista va en dos columnas desde 480 px.
 */
export function PricingCard({
	variant = "icon",
	name,
	headingLevel = 3,
	price,
	period,
	description,
	badge,
	icon = Zap,
	features,
	featuresTitle,
	featuresDescription,
	actions,
	banner,
	callout,
	className,
}: PricingCardProps) {
	const Heading = `h${headingLevel}` as "h3";
	const checks = CHECKS[variant];
	const primary = variant === "primary-simple" || variant === "primary-icon";
	const left = variant === "dual-check-items" || variant === "dual-action";
	const priceNode = (size: "lg" | "md") => (
		<p
			className={cx(
				"m-0 font-display font-semibold text-primary tabular-nums tracking-[-0.02em]",
				size === "lg" ? "text-display-lg @max-sm:text-display-md" : "text-display-md",
			)}
		>
			{price}
			{period ? (
				<span className="ml-1 font-body text-md font-medium tracking-normal text-tertiary">
					{period}
				</span>
			) : null}
		</p>
	);
	const desc = description ? <p className="m-0 text-md text-tertiary text-pretty">{description}</p> : null;
	const list = (
		// It takes the height that is left, so that the buttons of a row of cards are level
		<div className="flex flex-1 flex-col gap-6">
			{featuresTitle || featuresDescription ? (
				<div className="flex flex-col gap-1">
					{featuresTitle ? (
						<p className="m-0 text-sm font-semibold uppercase text-primary">{featuresTitle}</p>
					) : null}
					{featuresDescription ? (
						<p className="m-0 text-md text-tertiary">{featuresDescription}</p>
					) : null}
				</div>
			) : null}
			<ul
				className={cx(
					"m-0 grid list-none grid-cols-1 gap-4 p-0",
					variant === "dual-check-items" && "@lg:grid-cols-2 @lg:gap-x-8",
				)}
			>
				{features.map((f, i) => (
					// biome-ignore lint/suspicious/noArrayIndexKey: lista fija; los elementos pueden ser nodos
					<CheckItem key={i} variant={checks.type} color={checks.color} size="md">
						{f}
					</CheckItem>
				))}
			</ul>
		</div>
	);
	const actionsNode = <div className="flex flex-col gap-3 [&>*]:w-full">{actions}</div>;

	let header: ReactNode;
	if (variant === "icon")
		header = (
			<div className="flex flex-col items-center gap-2 text-center">
				<FeaturedIcon icon={icon} variant="light" color="brand" size="lg" className="mb-2" />
				<Heading className="m-0 text-xl font-semibold text-brand-secondary">{name}</Heading>
				{priceNode("lg")}
				{desc}
			</div>
		);
	else if (variant === "primary-icon")
		header = (
			<div className="flex flex-col items-center gap-2 text-center">
				<FeaturedIcon icon={icon} variant="light" color="brand" size="lg" className="mb-2" />
				{priceNode("lg")}
				<Heading className="m-0 text-xl font-semibold text-primary">{name}</Heading>
				{desc}
			</div>
		);
	else if (variant === "icon-offset")
		header = (
			<div className="flex flex-col items-center gap-2 text-center">
				<Heading className="m-0 text-xl font-semibold text-primary">{name}</Heading>
				{priceNode("lg")}
				{desc}
			</div>
		);
	else if (variant === "badge" || variant === "badge-group")
		header = (
			<div className="flex flex-col items-center gap-4 text-center">
				<Heading className="m-0 flex max-w-full">
					{variant === "badge-group" && badge ? (
						<BadgeGroup badge={name} color="brand" size="md">
							{badge}
						</BadgeGroup>
					) : (
						<Badge size="md" color="brand">
							{name}
						</Badge>
					)}
				</Heading>
				{priceNode("lg")}
				{desc}
			</div>
		);
	else if (left)
		header = (
			<div
				className={cx(
					"flex gap-4",
					variant === "dual-check-items" ? "flex-wrap items-start justify-between" : "flex-col",
				)}
			>
				<div className="flex flex-col gap-1">
					<div className="flex flex-wrap items-center gap-2">
						<Heading className="m-0 text-xl font-semibold text-primary">{name}</Heading>
						{badge ? (
							<Badge size="md" color="brand">
								{badge}
							</Badge>
						) : null}
					</div>
					{variant === "dual-check-items" ? desc : null}
				</div>
				{priceNode("md")}
				{variant === "dual-action" ? desc : null}
			</div>
		);
	else
		header = (
			<div className="flex flex-col items-center gap-2 text-center">
				{priceNode("lg")}
				<Heading className="m-0 text-xl font-semibold text-primary">{name}</Heading>
				{desc}
			</div>
		);

	return (
		<article
			className={cx(
				"@container relative flex w-full flex-col font-body wrap-break-word",
				variant === "icon-offset" && "mt-6",
				// The room of the note, also without it: the cards of a row start level
				variant === "call-out" && "mt-7",
				primary
					? "rounded-2xl bg-brand-primary_alt"
					: "rounded-2xl bg-primary shadow-[var(--shadow-lg),inset_0_0_0_1px_var(--border-secondary_alt)]",
				variant === "dual-check-items" ? "max-w-[576px]" : "max-w-[400px]",
				className,
			)}
		>
			{callout && variant === "call-out" ? (
				<span className="absolute -top-7 right-4 text-sm font-semibold text-brand-secondary">
					{callout}
				</span>
			) : null}
			{variant === "icon-offset" ? (
				<span className="absolute -top-6 left-1/2 -translate-x-1/2">
					<FeaturedIcon icon={icon} variant="modern" color="gray" size="lg" />
				</span>
			) : null}
			{variant === "banner" && banner ? (
				<p className="m-0 rounded-t-2xl bg-brand-solid px-6 py-3 text-center text-md font-semibold text-white">
					{banner}
				</p>
			) : null}
			<div
				className={cx(
					"flex flex-1 flex-col gap-8 p-8 @max-sm:p-6",
					variant === "icon-offset" && "pt-12 @max-sm:pt-12",
				)}
			>
				{header}
				{variant === "badge" || variant === "dual-action" ? actionsNode : null}
				{list}
				{variant === "icon" || variant === "badge" || variant === "dual-action" ? null : actionsNode}
			</div>
			{variant === "icon" ? (
				<div className="rounded-b-2xl border-t border-secondary bg-secondary p-8 @max-sm:p-6">
					{actionsNode}
				</div>
			) : null}
		</article>
	);
}
