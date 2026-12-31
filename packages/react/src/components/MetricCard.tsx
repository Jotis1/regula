import { DotsVertical, Minus, TrendDown01, TrendUp01 } from "@untitledui/icons";
import { isValidElement, type ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { DynIcon, type IconProp } from "../internal/icon.js";
import { said, saidLabel, say } from "../internal/say.js";
import { Button } from "./Button.js";
import { FeaturedIcon } from "./FeaturedIcon.js";

/**
 * Icon styles of the Figma (`Metric item`, `1560:266217`): `featured` (colour circle above the label),
 * `featured-inline` (brand circle next to the title), `modern` (white square with an edge, above) and `modern-inline`
 * (square next to the label and the figure).
 */
export type MetricCardIconVariant = "featured" | "featured-inline" | "modern" | "modern-inline";

/**
 * Chart styles: `sparkline` (small, on the right of the figure), `area` (soft area on the right, with the icon in the
 * title), `line` (full-width line under the figure) and `header` (like `line`, with the title in a band).
 */
export type MetricCardChartVariant = "sparkline" | "area" | "line" | "header";

export type MetricCardTrend = "up" | "down" | "flat";

export interface MetricCardProps {
	/** What the metric measures. */
	label: ReactNode;
	/** The figure, in Bricolage Grotesque 30/38 semibold. */
	value: ReactNode;
	/** Change from the previous period, such as "12%". */
	change?: ReactNode;
	/**
	 * It goes up (arrow up, in green), goes down (arrow down, in red) or stays the same (grey, with a dash): always
	 * with a drawing, never colour alone. `goodWhen` swaps the colours. Without `trend`, a change of zero (`0%`) is
	 * `flat`, a negative one (`-5%`) is `down` and any other is `up`.
	 * @default "up"
	 */
	trend?: MetricCardTrend;
	/**
	 * Which direction is good news, and goes in green. For an expense, `"down"`: if it goes down it shows in green and
	 * if it goes up, in red. The arrow does not change.
	 * @default "up"
	 */
	goodWhen?: "up" | "down";
	/** Comparison period, such as "vs. September". */
	period?: ReactNode;
	/**
	 * Menu of the card: a node, such as a `Dropdown` with `trigger`, in place of the button with three dots of
	 * `onMenu`. `false` hides that button (an extension of the guide).
	 */
	menu?: boolean | ReactNode;
	/** Paints the button with three dots, and is called when it is pressed (an extension of the guide). */
	onMenu?: () => void;
	/** Icon of the metric, in the style of `iconVariant`. */
	icon?: IconProp;
	/**
	 * Look and place of `icon`. With a `chart`, the icon is only seen in `area`.
	 * - `featured`: a circle above the label, in the colour of the trend.
	 * - `featured-inline`: a circle of the brand colour, next to the title.
	 * - `modern`: a neutral square with a border, above the label.
	 * - `modern-inline`: the same square, on the left of the label and the figure.
	 * @default "featured"
	 */
	iconVariant?: MetricCardIconVariant;
	/** Values of the mini chart, without axes. It goes in the colour of the change. */
	chart?: number[];
	/**
	 * Where `chart` goes.
	 * - `sparkline`: a small line on the right of the figure, with the change under the figure.
	 * - `area`: the same small line, with `icon` next to the title and the change next to the figure.
	 * - `line`: a line as wide as the card, under the figure.
	 * - `header`: the same as `line`, with the title in a grey band above.
	 * @default "sparkline"
	 */
	chartVariant?: MetricCardChartVariant;
	/** The change as a badge (`↗ 100%` with a border), as in the simple cards in Figma. */
	changeBadge?: boolean;
	/** Footer under a line: a "View report" link or a button with settings. */
	footer?: ReactNode;
	/** The texts that the component brings, to replace or translate them. */
	labels?: {
		/** Said before a change that goes up. @default "Sube" */
		rising?: string;
		/** Said before a change that goes down. @default "Baja" */
		falling?: string;
		/** Said when nothing changes. @default "Sin cambios" */
		unchanged?: string;
		/** Accessible name of the button with three dots. @default "Más opciones" */
		menu?: string;
	};
	/** Extra classes, merged with the component's own. */
	className?: string;
}

const TREND = {
	up: {
		icon: TrendUp01,
		text: "text-success-primary",
		mark: "text-fg-success-secondary",
		line: "var(--fg-success-secondary)",
		circle: "success",
	},
	down: {
		icon: TrendDown01,
		text: "text-error-primary",
		mark: "text-fg-error-secondary",
		line: "var(--fg-error-secondary)",
		circle: "error",
	},
	flat: {
		icon: Minus,
		text: "text-tertiary",
		mark: "text-fg-quaternary",
		line: "var(--fg-quaternary)",
		circle: "gray",
	},
} as const;

/** «0%» or «0,0 €»: it has figures and all of them are zero. */
const isZero = (change: ReactNode) => typeof change === "string" && /0/.test(change) && !/[1-9]/.test(change);

/** «-5%», «−5%», «-50 €» or «€-50»: the sign goes before the first figure, so «10-20%» is not one. */
const isNegative = (change: ReactNode) => /^[\s(]*\p{Sc}?\s?[-\u2212]\s?\p{Sc}?\s?\d/u.test(String(change));

const trendOf = ({ trend, change }: Pick<MetricCardProps, "trend" | "change">): MetricCardTrend =>
	trend ?? (isZero(change) ? "flat" : isNegative(change) ? "down" : "up");

/** The trend whose colours it wears: when going down is good, they change sides. */
const toneOf = (trend: MetricCardTrend, goodWhen: MetricCardProps["goodWhen"]): MetricCardTrend =>
	goodWhen !== "down" || trend === "flat" ? trend : trend === "up" ? "down" : "up";

/** Points of the mini chart in a box of `w`×`h`, with a margin for the stroke. What is not a number is skipped. */
function sparkPath(data: number[], w: number, h: number) {
	const numbers = data.filter(Number.isFinite);
	const min = Math.min(...numbers);
	const max = Math.max(...numbers);
	const span = max - min || 1;
	const pts = data
		.map((v, i) => [(i / (data.length - 1)) * w, 2 + (1 - (v - min) / span) * (h - 4)])
		.filter((_, i) => Number.isFinite(data[i]));
	// A single point has no line: it goes from side to side
	if (pts.length === 1) pts.splice(0, 1, [0, h / 2], [w, h / 2]);
	const from = pts[0]?.[0] ?? 0;
	const to = pts.at(-1)?.[0] ?? w;
	const line = pts
		.map(([x, y], i) => `${i ? "L" : "M"}${(x as number).toFixed(1)} ${(y as number).toFixed(1)}`)
		.join(" ");
	return { line, area: `${line} L${to} ${h} L${from} ${h} Z` };
}

function MiniChart({ data, tone, wide }: { data: number[]; tone: MetricCardTrend; wide?: boolean }) {
	const w = wide ? 320 : 112;
	const h = wide ? 64 : 56;
	const { line, area } = sparkPath(data, w, h);
	const color = TREND[tone].line;
	return (
		<svg
			viewBox={`0 0 ${w} ${h}`}
			preserveAspectRatio="none"
			aria-hidden="true"
			className={cx("block flex-none overflow-visible", wide ? "h-16 w-full" : "h-14 w-28")}
		>
			<path d={area} fill={color} opacity={0.12} />
			<path
				d={line}
				fill="none"
				stroke={color}
				strokeWidth={2}
				strokeLinejoin="round"
				vectorEffect="non-scaling-stroke"
			/>
		</svg>
	);
}

function MenuButton({ menu, onMenu, labels }: Pick<MetricCardProps, "menu" | "onMenu" | "labels">) {
	return menu === true || (menu === undefined && onMenu) ? (
		<Button
			hierarchy="tertiary"
			size="sm"
			iconOnly={DotsVertical}
			label={saidLabel(labels?.menu ?? say("moreOptions"))}
			onClick={onMenu}
			// The dots, level with the title and with the edge of the text: the button is bigger than what is seen
			className="-my-2 -mr-4"
		/>
	) : isValidElement(menu) ? (
		menu
	) : null;
}

const trendText = (trend: MetricCardTrend, labels: MetricCardProps["labels"]) =>
	({
		up: labels?.rising ?? say("rising"),
		down: labels?.falling ?? say("falling"),
		flat: labels?.unchanged ?? say("unchanged"),
	})[trend];

function Change({
	change,
	trend,
	tone,
	period,
	badge,
	labels,
}: {
	change: ReactNode;
	trend: MetricCardTrend;
	tone: MetricCardTrend;
	period?: ReactNode;
	badge?: boolean;
	labels: MetricCardProps["labels"];
}) {
	return (
		<span className="inline-flex flex-wrap items-center gap-2 text-sm font-medium text-tertiary">
			<span
				className={cx(
					"inline-flex items-center gap-1 font-medium",
					TREND[tone].text,
					badge &&
						"rounded-md bg-primary px-1.5 py-0.5 text-xs text-secondary shadow-[inset_0_0_0_1px_var(--border-primary)]",
				)}
			>
				<span className={cx("inline-flex", badge && TREND[tone].mark)}>
					<DynIcon icon={TREND[trend].icon} size={badge ? 12 : 16} />
				</span>
				<span className="sr-only">{said(trendText(trend, labels))} </span>
				{change}
			</span>
			{period ?? null}
		</span>
	);
}

/** Card with a key figure, its trend and the comparison period. */
export function MetricCard({
	label,
	value,
	change,
	trend: given,
	goodWhen,
	period,
	menu,
	onMenu,
	labels,
	icon,
	iconVariant = "featured",
	chart,
	chartVariant = "sparkline",
	changeBadge,
	footer,
	className,
}: MetricCardProps) {
	const trend = trendOf({ trend: given, change });
	const tone = toneOf(trend, goodWhen);
	const hasChart = !!chart?.length && chart.some(Number.isFinite);
	const inline = iconVariant === "featured-inline";
	const modernInline = iconVariant === "modern-inline";
	const header = hasChart && chartVariant === "header";
	const iconNode = icon ? (
		<FeaturedIcon
			icon={icon}
			size="md"
			variant={iconVariant === "modern" || modernInline ? "modern" : "light"}
			color={inline ? "brand" : iconVariant === "featured" ? TREND[tone].circle : "gray"}
		/>
	) : null;
	const changeNode = change ? (
		<Change
			labels={labels}
			change={change}
			trend={trend}
			tone={tone}
			period={period}
			badge={changeBadge}
		/>
	) : null;
	const titleStrong = inline || (hasChart && chartVariant !== "line");
	const labelNode = (
		<span
			className={cx(
				"min-w-0 text-balance wrap-anywhere",
				titleStrong ? "text-md font-semibold text-primary" : "text-sm font-medium text-tertiary",
			)}
		>
			{label}
		</span>
	);
	const valueNode = (
		<span className="font-display max-w-full text-display-sm font-semibold text-primary tabular-nums wrap-break-word">
			{value}
		</span>
	);

	let top: ReactNode;
	let middle: ReactNode;
	if (hasChart && (chartVariant === "line" || chartVariant === "header")) {
		top = header ? null : (
			<div className="flex items-start justify-between gap-2">
				{labelNode}
				<MenuButton menu={menu} onMenu={onMenu} labels={labels} />
			</div>
		);
		middle = (
			<div className="flex flex-col gap-3">
				<div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
					{valueNode}
					{changeNode}
				</div>
				<MiniChart data={chart} tone={tone} wide />
			</div>
		);
	} else if (hasChart) {
		top = (
			<div className="flex items-center justify-between gap-2">
				<span className="flex min-w-0 items-center gap-3">
					{chartVariant === "area" ? iconNode : null}
					{labelNode}
				</span>
				<MenuButton menu={menu} onMenu={onMenu} labels={labels} />
			</div>
		);
		middle = (
			<div className="flex flex-wrap items-end justify-between gap-x-1 gap-y-4">
				<div
					className={cx(
						// The chart goes below only when the figure does not fit at its side
						"flex max-w-full min-w-min flex-1",
						chartVariant === "area" ? "flex-wrap items-baseline gap-x-2" : "flex-col gap-2",
					)}
				>
					{valueNode}
					{changeNode}
				</div>
				<MiniChart data={chart} tone={tone} />
			</div>
		);
	} else if (inline) {
		top = (
			<div className="flex items-center justify-between gap-2">
				<span className="flex min-w-0 items-center gap-3">
					{iconNode}
					{labelNode}
				</span>
				<MenuButton menu={menu} onMenu={onMenu} labels={labels} />
			</div>
		);
		middle = (
			<div className="flex flex-col gap-2">
				{valueNode}
				{changeNode}
			</div>
		);
	} else if (modernInline) {
		top = null;
		middle = (
			<div className="flex items-start gap-3">
				{iconNode}
				<div className="flex min-w-0 flex-1 flex-col">
					<span className="flex items-start justify-between gap-2">
						{labelNode}
						<MenuButton menu={menu} onMenu={onMenu} labels={labels} />
					</span>
					<span className="flex flex-wrap items-center justify-between gap-2">
						{valueNode}
						{changeNode}
					</span>
				</div>
			</div>
		);
	} else {
		top = icon ? (
			<div className="flex items-center justify-between gap-2">
				{iconNode}
				<MenuButton menu={menu} onMenu={onMenu} labels={labels} />
			</div>
		) : null;
		middle = (
			<div className="flex flex-col gap-1">
				<span className="flex items-start justify-between gap-2">
					{labelNode}
					{icon ? null : <MenuButton menu={menu} onMenu={onMenu} labels={labels} />}
				</span>
				<span className="flex flex-wrap items-center justify-between gap-2">
					{valueNode}
					{changeNode}
				</span>
			</div>
		);
	}

	return (
		<div
			className={cx(
				// A real border and not an inner shadow: children with a background would cover the shadow
				"flex flex-col overflow-hidden rounded-xl border border-solid border-secondary bg-primary font-body shadow-xs",
				header && "bg-secondary",
				className,
			)}
		>
			{header ? (
				<div className="flex items-center justify-between gap-2 px-5 py-2.5">
					{labelNode}
					<MenuButton menu={menu} onMenu={onMenu} labels={labels} />
				</div>
			) : null}
			<div
				className={cx(
					"flex flex-1 flex-col gap-4 px-5 py-5",
					header && "-mx-px -mb-px rounded-xl border border-solid border-secondary bg-primary",
				)}
			>
				{top}
				{middle}
			</div>
			{footer ? (
				<div
					className={cx(
						"flex items-center justify-between gap-3 px-5 py-3",
						// With `header`, the box above has its own rounded border: a line would touch its corners
						!header && "shadow-[inset_0_1px_0_var(--border-secondary)]",
					)}
				>
					{footer}
				</div>
			) : null}
		</div>
	);
}
