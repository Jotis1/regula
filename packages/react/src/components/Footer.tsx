import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { Link } from "../internal/link.js";

export type FooterVariant =
	| "columns"
	| "columns-social"
	| "columns-app"
	| "columns-newsletter"
	| "columns-tagline"
	| "newsletter-top"
	| "links-app"
	| "links-newsletter"
	| "cta-band"
	| "cta-split"
	| "cta-centered"
	| "cta-centered-columns"
	| "cta-centered-links"
	| "centered"
	| "centered-newsletter"
	| "compact-links"
	| "compact"
	| "compact-social"
	| "compact-app";

/** A link of the footer. */
export type FooterLink = {
	/** The text of the link. */
	label: ReactNode;
	/** After the link, such as "New". Only in the columns. */
	badge?: ReactNode;
} & (
	| {
			/** Where the link goes. */
			href: string;
			/** `_blank` opens the link in another tab, and a screen reader says so. */
			target?: string;
			onClick?: never;
	  }
	| {
			/** In place of `href`, for what opens here, such as the cookie settings: it is a button that looks like a link. */
			onClick: () => void;
			href?: never;
			target?: never;
	  }
);

/** Links under a title. */
export interface FooterColumn {
	/** Heading of the column. */
	title: ReactNode;
	/** The links in the column. */
	links: FooterLink[];
}

export interface FooterProps {
	/**
	 * What the footer carries, and where.
	 * - `columns`: Columns of links, with the brand and the copyright below. The safe choice.
	 * - `columns-social`: The brand beside the columns, and the social links in a band below.
	 * - `columns-app`: Columns of links and, beside them, the download of the app.
	 * - `columns-newsletter`: The brand, the columns and a newsletter form, side by side.
	 * - `columns-tagline`: The brand beside the columns, and a closing line (`cta`, without its actions) below.
	 * - `newsletter-top`: A newsletter form over the columns.
	 * - `links-app`: A few links in a row under the brand, and the download of the app beside them.
	 * - `links-newsletter`: A few links in a row under the brand, and a newsletter form beside them.
	 * - `cta-band`: A call to action in a band of colour, over the columns.
	 * - `cta-split`: A call to action with its buttons at the other side, over the columns.
	 * - `cta-centered`: A centred call to action with the brand, and no links but the legal ones.
	 * - `cta-centered-columns`: A centred call to action over the columns.
	 * - `cta-centered-links`: A centred call to action over the brand, a few links in a row and `aside`.
	 * - `centered`: The brand and a few links, centred.
	 * - `centered-newsletter`: The brand and a few links, centred, and a newsletter form below.
	 * - `compact-links`: One line: the brand, a few links and the copyright.
	 * - `compact`: One line: the brand and the copyright.
	 * - `compact-social`: One line: the social links, the brand and the copyright.
	 * - `compact-app`: The brand with `aside` at the other side, and the copyright below.
	 * @default "columns"
	 */
	variant?: FooterVariant;
	/** `default` over `bg-primary` - `brand` over `bg-brand-section`. @default "default" */
	theme?: "default" | "brand";
	/** The brand (usually a link to the home page). */
	brand?: ReactNode;
	/**
	 * One or two lines under the brand, in the types with it at the side: `columns-social`, `columns-newsletter`,
	 * `links-app`, `links-newsletter`, `cta-split`, `cta-centered-links`, `cta-band`, `columns-tagline`.
	 */
	description?: ReactNode;
	/**
	 * Under the description: a rating, the avatars of customers… In the types with the brand at the side and in
	 * `newsletter-top`.
	 */
	extra?: ReactNode;
	/**
	 * Columns of links with their title, in `columns`, `columns-social`, `columns-app`, `columns-newsletter`,
	 * `newsletter-top`, `cta-centered-columns`, `cta-split`, `cta-band`, `columns-tagline`.
	 */
	columns?: FooterColumn[];
	/**
	 * Links in a row, in `links-app`, `links-newsletter`, `cta-centered-links`, `centered`, `centered-newsletter`,
	 * `compact-links`.
	 */
	links?: FooterLink[];
	/**
	 * Call at the top (or at the foot in `columns-tagline`, without actions): title, text and actions. In
	 * `newsletter-top`, `cta-centered-columns`, `cta-split`, `cta-centered-links`, `cta-band`, `cta-centered`,
	 * `columns-tagline`.
	 */
	cta?: { title: ReactNode; description?: ReactNode; actions?: ReactNode };
	/**
	 * On the right, or at the foot in `centered-newsletter`: "Download the app" with its badges, a form… In
	 * `columns-app`, `columns-newsletter`, `links-app`, `links-newsletter`, `cta-centered-links`,
	 * `centered-newsletter`, `compact-app`.
	 */
	aside?: ReactNode;
	/** "© 2027 Regula. All rights reserved." */
	copyright?: ReactNode;
	/**
	 * Legal links at the foot (Terms, Privacy, Cookies), in `columns-newsletter`, `links-newsletter`, `cta-centered`,
	 * `centered`.
	 */
	legal?: FooterLink[];
	/**
	 * Social icons, as links with a name, in `columns-social`, `links-app`, `cta-split`, `cta-centered-links`,
	 * `cta-band`, `compact-social`.
	 */
	social?: ReactNode;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/** The margins of `Container`, which change at 1024px. */
const WRAP = "mx-auto w-full max-w-[var(--container-max-width-desktop)] px-8 @max-5xl:px-4";

/** Colours by theme: column title, link, text, soft text, divider and the band. */
const TONE = {
	default: {
		root: "bg-primary",
		title: "text-quaternary",
		titleStrong: "text-primary",
		link: "text-tertiary hover:text-tertiary_hover",
		linkBrand: "text-brand-secondary hover:text-brand-secondary_hover",
		text: "text-tertiary",
		soft: "text-quaternary",
		heading: "text-primary",
		divider: "border-secondary",
		band: "bg-secondary",
	},
	brand: {
		root: "bg-brand-section",
		title: "text-tertiary_on-brand",
		titleStrong: "text-primary_on-brand",
		link: "text-secondary_on-brand hover:text-primary_on-brand",
		linkBrand: "text-secondary_on-brand hover:text-primary_on-brand",
		text: "text-tertiary_on-brand",
		soft: "text-quaternary_on-brand",
		heading: "text-primary_on-brand",
		divider: "border-brand_alt",
		band: "bg-brand-section_subtle",
	},
} as const;
type Tone = (typeof TONE)[keyof typeof TONE];

// What each variant carries, with its name in the Figma
interface Layout {
	/** At the top: the call to action centred, at the sides, or in a band with a background. */
	cta?: "center" | "split" | "band" | "newsletter";
	/** The brand block on the left of the columns, or centred. */
	brandBlock?: "side" | "center" | "bottom";
	/** Whether the link columns are shown. */
	columns?: boolean;
	/** Links in a row under the brand. */
	rowLinks?: boolean;
	/** Whether the side block is shown. */
	aside?: boolean;
	/** Columns with a dark title and brand links. */
	strong?: boolean;
	/**
	 * The bottom: brand and copyright, copyright and social links, copyright and legal links, form and copyright, or
	 * tagline and copyright.
	 */
	bottom: "brand" | "social" | "legal" | "form" | "tagline";
	/** The bottom goes in a band with a background. */
	bottomBand?: boolean;
}
const LAYOUT: Record<Exclude<FooterVariant, `compact${string}`>, Layout> = {
	columns: { columns: true, bottom: "brand" }, // large-01
	"columns-social": { brandBlock: "side", columns: true, bottom: "social", bottomBand: true }, // large-02
	"columns-app": { columns: true, aside: true, strong: true, bottom: "brand" }, // large-03
	"columns-newsletter": { brandBlock: "side", columns: true, aside: true, strong: true, bottom: "legal" }, // large-04
	"newsletter-top": { cta: "newsletter", columns: true, bottom: "brand" }, // large-05
	"links-app": { brandBlock: "side", rowLinks: true, aside: true, bottom: "social" }, // large-07
	"links-newsletter": { brandBlock: "side", rowLinks: true, aside: true, bottom: "legal" }, // large-08
	"cta-centered-columns": { cta: "center", columns: true, bottom: "brand" }, // large-09
	"cta-split": { cta: "split", brandBlock: "side", columns: true, bottom: "social" }, // large-10
	"cta-centered-links": {
		cta: "center",
		brandBlock: "side",
		rowLinks: true,
		aside: true,
		bottom: "social",
	}, // large-11
	"cta-band": { cta: "band", brandBlock: "side", columns: true, bottom: "social" }, // large-12 and large-06
	"cta-centered": { cta: "center", brandBlock: "center", bottom: "legal" }, // large-13
	"columns-tagline": { brandBlock: "side", columns: true, bottom: "tagline" }, // large-14
	centered: { brandBlock: "center", rowLinks: true, bottom: "legal" }, // large-15
	"centered-newsletter": { brandBlock: "center", rowLinks: true, bottom: "form" }, // large-16
};

/** A link, or the button that looks like it. */
function Action({
	link: { label, href, target, onClick },
	className,
}: {
	link: FooterLink;
	className: string;
}) {
	return href === undefined ? (
		<button
			type="button"
			onClick={onClick}
			className={cx("cursor-pointer border-0 bg-transparent p-0 text-start font-body", className)}
		>
			{label}
		</button>
	) : (
		<Link href={href} target={target} className={cx("no-underline", className)}>
			{label}
		</Link>
	);
}

function Links({ links, tone, className }: { links: FooterLink[]; tone: Tone; className?: string }) {
	return (
		<ul className={cx("m-0 flex list-none flex-wrap gap-x-8 gap-y-3 p-0", className)}>
			{links.map((l, i) => (
				// biome-ignore lint/suspicious/noArrayIndexKey: fixed links; they can be nodes and repeat their address
				<li key={i} className="min-w-0">
					<Action link={l} className={cx("text-md font-semibold", tone.link)} />
				</li>
			))}
		</ul>
	);
}

function Columns({ columns, tone, strong }: { columns: FooterColumn[]; tone: Tone; strong?: boolean }) {
	return (
		// Equal columns, each as wide as its longest word at least: the ones that do not fit go down
		<div className="flex min-w-0 flex-1 flex-wrap gap-8 @max-3xl:grid @max-3xl:grid-cols-2">
			{columns.map((c, i) => (
				// biome-ignore lint/suspicious/noArrayIndexKey: fixed columns; the titles can be nodes
				<div key={i} className="flex max-w-full min-w-min flex-1 flex-col gap-4 @max-3xl:min-w-0">
					<h2 className={cx("m-0 text-sm font-semibold", strong ? tone.titleStrong : tone.title)}>
						{c.title}
					</h2>
					<ul className="m-0 flex list-none flex-col gap-3 p-0">
						{c.links.map((l, j) => (
							// biome-ignore lint/suspicious/noArrayIndexKey: fixed links; they can be nodes and repeat their address
							<li key={j} className="flex flex-wrap items-center gap-2">
								<Action
									link={l}
									className={cx(
										"min-w-0 text-md font-semibold",
										strong ? tone.linkBrand : tone.link,
									)}
								/>
								{l.badge}
							</li>
						))}
					</ul>
				</div>
			))}
		</div>
	);
}

/**
 * Footer of a marketing site (Figma `Footer`, `1517:334473`): nineteen types, with the brand, columns or a row of
 * links, a call to action, a block on the right and the bottom with the copyright, in the default and brand themes. In
 * a container of less than 1024 px, the blocks go one under another, and in one of less than 768, the columns go two by
 * two, like the Figma on mobile.
 */
export function Footer({
	variant = "columns",
	theme = "default",
	brand,
	description,
	extra,
	columns = [],
	links = [],
	cta,
	aside,
	copyright,
	legal = [],
	social,
	className,
}: FooterProps) {
	const tone = TONE[theme];
	const root = cx("@container w-full font-body wrap-break-word", tone.root, className);
	const copy = copyright ? <p className={cx("m-0 text-md", tone.soft)}>{copyright}</p> : null;
	const legalLinks = legal.length ? (
		<ul className="m-0 flex list-none flex-wrap gap-x-4 gap-y-2 p-0">
			{legal.map((l, i) => (
				// biome-ignore lint/suspicious/noArrayIndexKey: fixed links; they can be nodes and repeat their address
				<li key={i} className="min-w-0">
					<Action link={l} className={cx("text-md hover:underline", tone.soft)} />
				</li>
			))}
		</ul>
	) : null;

	if (variant.startsWith("compact")) {
		const row =
			"flex flex-wrap items-center justify-between gap-6 @max-3xl:flex-col @max-3xl:items-start";
		return (
			<footer className={root}>
				<div className={cx(WRAP, "py-12")}>
					{variant === "compact-links" ? (
						<div className={row}>
							{brand}
							{links.length ? <Links links={links} tone={tone} /> : null}
							{copy}
						</div>
					) : variant === "compact" ? (
						<div className={row}>
							{brand}
							{copy}
						</div>
					) : variant === "compact-social" ? (
						<div className={cx(row, "@3xl:grid @3xl:grid-cols-3")}>
							<div className="flex items-center gap-4">{social}</div>
							<div className="@3xl:justify-self-center">{brand}</div>
							{copy ? <div className="@3xl:justify-self-end">{copy}</div> : null}
						</div>
					) : (
						<div className="flex flex-col gap-8">
							<div className={row}>
								{brand}
								{aside}
							</div>
							{copy ? (
								<div className="flex justify-end @max-3xl:justify-start">{copy}</div>
							) : null}
						</div>
					)}
				</div>
			</footer>
		);
	}

	const L = LAYOUT[variant as keyof typeof LAYOUT];
	const brandSide = (
		<div className="flex max-w-80 flex-col gap-6">
			{brand}
			{description ? <p className={cx("m-0 text-md text-pretty", tone.text)}>{description}</p> : null}
			{extra}
			{L.rowLinks ? <Links links={links} tone={tone} /> : null}
		</div>
	);
	const ctaTitle = (big?: boolean) =>
		cta ? (
			<h2
				className={cx(
					"m-0 font-display font-semibold text-balance",
					tone.heading,
					big ? "text-display-sm @max-3xl:text-display-xs" : "text-xl",
				)}
			>
				{cta.title}
			</h2>
		) : null;
	const ctaText = cta?.description ? (
		<p
			className={cx(
				"m-0",
				tone.text,
				L.cta === "newsletter" || L.cta === "band" ? "text-md" : "text-xl @max-3xl:text-lg",
			)}
		>
			{cta.description}
		</p>
	) : null;

	let top: ReactNode = null;
	if (cta && L.cta === "center")
		top = (
			<div className="flex flex-col items-center gap-4 text-center">
				{L.brandBlock === "center" ? brand : null}
				{ctaTitle(true)}
				{ctaText}
				{cta.actions ? (
					<div className="mt-4 flex flex-wrap justify-center gap-3">{cta.actions}</div>
				) : null}
			</div>
		);
	else if (cta && L.cta === "split")
		top = (
			<div className="flex flex-wrap items-start justify-between gap-8">
				<div className="flex flex-col gap-4">
					{ctaTitle(true)}
					{ctaText}
				</div>
				{cta.actions ? <div className="flex flex-wrap gap-3">{cta.actions}</div> : null}
			</div>
		);
	else if (cta && (L.cta === "newsletter" || L.cta === "band"))
		top = (
			<div className="flex flex-wrap items-start justify-between gap-8">
				<div className="flex flex-col gap-2">
					{ctaTitle(L.cta === "band")}
					{ctaText}
					{extra && L.cta === "newsletter" ? <div className="mt-4">{extra}</div> : null}
				</div>
				{cta.actions ? (
					<div className="flex flex-wrap gap-3 @max-3xl:w-full">{cta.actions}</div>
				) : null}
			</div>
		);

	const middle =
		// `cta-centered` has the brand in its call: without it, the brand goes here
		L.brandBlock === "center" && !top ? (
			<div className="flex flex-col items-center gap-8 text-center">
				{brand}
				{L.rowLinks && links.length ? (
					<Links links={links} tone={tone} className="justify-center" />
				) : null}
			</div>
		) : L.columns || L.rowLinks || L.aside ? (
			<div
				className={cx(
					"flex gap-16 @max-5xl:flex-col @max-5xl:gap-12",
					// With something at each side, the columns need more room
					L.brandBlock === "side" &&
						L.columns &&
						L.aside &&
						aside &&
						"@max-6xl:flex-col @max-6xl:gap-12",
				)}
			>
				{L.brandBlock === "side" ? (
					<div className="w-80 max-w-full flex-none">{brandSide}</div>
				) : null}
				{L.columns ? <Columns columns={columns} tone={tone} strong={L.strong} /> : null}
				{L.aside && aside ? (
					<div className={cx("max-w-full flex-none", !L.columns && "@5xl:ml-auto")}>{aside}</div>
				) : null}
			</div>
		) : null;

	const beside = { brand, social, legal: legal.length > 0, form: aside, tagline: cta }[L.bottom];
	const bottomBar =
		copyright || beside ? (
			<div className="flex flex-wrap items-center justify-between gap-6 @max-3xl:flex-col @max-3xl:items-start">
				{L.bottom === "brand" ? (
					<>
						{brand}
						{copy}
					</>
				) : L.bottom === "social" ? (
					<>
						{copy}
						<div className="flex items-center gap-6">{social}</div>
					</>
				) : L.bottom === "legal" ? (
					<>
						{copy}
						{legalLinks}
					</>
				) : L.bottom === "form" ? (
					<>
						{aside}
						{copy}
					</>
				) : (
					<>
						<div className="flex flex-col gap-1">
							{cta ? (
								<p className={cx("m-0 text-lg font-semibold text-balance", tone.heading)}>
									{cta.title}
								</p>
							) : null}
							{cta?.description ? (
								<p className={cx("m-0 text-md text-pretty", tone.text)}>{cta.description}</p>
							) : null}
						</div>
						{copy}
					</>
				)}
			</div>
		) : null;

	const divider = cx("border-t", tone.divider);
	return (
		<footer className={root}>
			{L.cta === "band" && top ? (
				<div className={tone.band}>
					<div className={cx(WRAP, "py-12")}>{top}</div>
				</div>
			) : null}
			<div className={cx(WRAP, "flex flex-col gap-12 pt-12 pb-12 @3xl:pt-16")}>
				{top && L.cta !== "band" ? top : null}
				{top && L.cta !== "band" && middle && L.cta !== "center" ? <div className={divider} /> : null}
				{top && L.cta === "center" && middle && variant === "cta-centered-links" ? (
					<div className={divider} />
				) : null}
				{middle}
				{bottomBar && !L.bottomBand ? <div className={cx(divider, "pt-8")}>{bottomBar}</div> : null}
			</div>
			{bottomBar && L.bottomBand ? (
				<div className={tone.band}>
					<div className={cx(WRAP, "py-12")}>{bottomBar}</div>
				</div>
			) : null}
		</footer>
	);
}
