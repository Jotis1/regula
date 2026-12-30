import { DotsVertical, Minus, TrendDown01, TrendUp01 } from "@untitledui/icons";
import { isValidElement, type ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { DynIcon, type IconProp } from "../internal/icon.js";
import { es } from "../messages/es.js";
import { Button } from "./Button.js";
import { FeaturedIcon } from "./FeaturedIcon.js";

/**
 * Estilos de icono del Figma (`Metric item`, `1560:266217`): `featured` (círculo de color encima de la etiqueta),
 * `featured-inline` (círculo de marca junto al título), `modern` (cuadro blanco con filo encima) y `modern-inline`
 * (cuadro junto a la etiqueta y la cifra).
 */
export type MetricCardIconStyle = "featured" | "featured-inline" | "modern" | "modern-inline";

/**
 * Estilos de gráfica: `sparkline` (pequeña a la derecha de la cifra), `area` (área suave a la derecha, con el icono
 * en el título), `line` (línea a todo el ancho bajo la cifra) y `header` (como `line`, con el título en una banda).
 */
export type MetricCardChartStyle = "sparkline" | "area" | "line" | "header";

export type MetricCardTrend = "up" | "down" | "flat";

export interface MetricCardProps {
	/** What the metric measures. */
	label: ReactNode;
	/** La cifra, en Bricolage Grotesque 36/44 semibold. */
	value: ReactNode;
	/** Cambio frente al periodo anterior, como "12%". */
	change?: ReactNode;
	/**
	 * Sube (flecha arriba, en verde), baja (flecha abajo, en rojo) o sigue igual (gris, con una raya): siempre con dibujo,
	 * nunca solo color. `goodWhen` cambia de lado los colores. Sin él, un cambio de cero (`0%`) es `flat`.
	 * @default "up"
	 */
	trend?: MetricCardTrend;
	/**
	 * Qué sentido es una buena noticia, y va en verde. En un gasto, `"down"`: si baja sale en verde y si sube, en rojo. La
	 * flecha no cambia.
	 * @default "up"
	 */
	goodWhen?: "up" | "down";
	/** Periodo de comparación, como "vs. septiembre". */
	period?: ReactNode;
	/**
	 * Menú de la tarjeta: un nodo, como un `Dropdown` con `trigger`, en lugar del botón de tres puntos de `onMenu`.
	 * `false` esconde ese botón (ampliación sobre la guía).
	 */
	menu?: boolean | ReactNode;
	/** Pinta el botón de tres puntos, y se llama al pulsarlo (ampliación sobre la guía). */
	onMenu?: () => void;
	/** Nombre del botón de tres puntos. @default "Más opciones" */
	menuLabel?: string;
	/** Icono de la métrica, con el estilo de `iconStyle`. */
	icon?: IconProp;
	/**
	 * Look of the box of `icon`.
	 * @default "featured"
	 */
	iconStyle?: MetricCardIconStyle;
	/** Valores de la mini gráfica, sin ejes. Va en el color del cambio. */
	chart?: number[];
	/**
	 * How `chart` is drawn.
	 * @default "sparkline"
	 */
	chartStyle?: MetricCardChartStyle;
	/** El cambio como insignia (`↗ 100%` con borde), como en las tarjetas simples del Figma. */
	changeBadge?: boolean;
	/** Pie bajo una raya: un enlace «Ver informe» o un botón con ajustes. */
	footer?: ReactNode;
	/** Lo que se lee antes del cambio, para sustituirlo: «Sube», «Baja» y «Sin cambios». */
	labels?: { rising?: string; falling?: string; unchanged?: string };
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

const trendOf = ({ trend, change }: Pick<MetricCardProps, "trend" | "change">): MetricCardTrend =>
	trend ?? (isZero(change) ? "flat" : "up");

/** The trend whose colours it wears: when going down is good, they change sides. */
const toneOf = (trend: MetricCardTrend, goodWhen: MetricCardProps["goodWhen"]): MetricCardTrend =>
	goodWhen !== "down" || trend === "flat" ? trend : trend === "up" ? "down" : "up";

/** Puntos de la mini gráfica en una caja de `w`×`h`, con un margen para el trazo. Lo que no es un número se salta. */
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

/** Tarjeta con una cifra clave, su tendencia y el periodo de comparación. */
export function MetricCard(props: MetricCardProps) {
	const { icon, chart, changeBadge, footer } = props;
	return icon || chart?.length || changeBadge || footer ? (
		<TypedMetricCard {...props} />
	) : (
		<ClassicMetricCard {...props} />
	);
}

function MenuButton({ menu, onMenu, menuLabel }: Pick<MetricCardProps, "menu" | "onMenu" | "menuLabel">) {
	return menu === true || (menu === undefined && onMenu) ? (
		<Button
			hierarchy="tertiary"
			size="sm"
			iconOnly={DotsVertical}
			label={menuLabel ?? es.moreOptions}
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
		up: labels?.rising ?? es.rising,
		down: labels?.falling ?? es.falling,
		flat: labels?.unchanged ?? es.unchanged,
	})[trend];

/** La de siempre: su HTML no cambia. */
function ClassicMetricCard({
	label,
	value,
	change,
	trend: given,
	goodWhen,
	period,
	menu,
	onMenu,
	menuLabel,
	labels,
	className,
}: MetricCardProps) {
	const trend = trendOf({ trend: given, change });
	const tone = toneOf(trend, goodWhen);
	return (
		<div
			className={cx(
				"flex flex-col gap-5 rounded-xl bg-primary px-6 py-5 font-body shadow-[var(--shadow-xs),inset_0_0_0_1px_var(--border-secondary)]",
				className,
			)}
		>
			<div className="flex items-center justify-between text-md font-semibold text-primary text-balance wrap-anywhere">
				{label}
				<MenuButton menu={menu} onMenu={onMenu} menuLabel={menuLabel} />
			</div>
			<div>
				<div className="font-display text-display-md font-semibold text-primary tabular-nums wrap-anywhere">
					{value}
				</div>
				{change ? (
					<div className="flex items-center gap-2 text-sm font-medium text-tertiary">
						<span className={cx("inline-flex items-center gap-1 font-medium", TREND[tone].text)}>
							<DynIcon icon={TREND[trend].icon} size={20} />
							<span className="sr-only">{trendText(trend, labels)} </span>
							{change}
						</span>
						{period ?? null}
					</div>
				) : null}
			</div>
		</div>
	);
}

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
				<span className="sr-only">{trendText(trend, labels)} </span>
				{change}
			</span>
			{period ?? null}
		</span>
	);
}

function TypedMetricCard({
	label,
	value,
	change,
	trend: given,
	goodWhen,
	period,
	menu,
	onMenu,
	menuLabel,
	labels,
	icon,
	iconStyle = "featured",
	chart,
	chartStyle = "sparkline",
	changeBadge,
	footer,
	className,
}: MetricCardProps) {
	const trend = trendOf({ trend: given, change });
	const tone = toneOf(trend, goodWhen);
	const hasChart = !!chart?.length && chart.some(Number.isFinite);
	const inline = iconStyle === "featured-inline";
	const modernInline = iconStyle === "modern-inline";
	const header = hasChart && chartStyle === "header";
	const iconNode = icon ? (
		<FeaturedIcon
			icon={icon}
			size="md"
			variant={iconStyle === "modern" || modernInline ? "modern" : "light"}
			color={inline ? "brand" : iconStyle === "featured" ? TREND[tone].circle : "gray"}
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
	const titleStrong = inline || (hasChart && chartStyle !== "line");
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
	if (hasChart && (chartStyle === "line" || chartStyle === "header")) {
		top = header ? null : (
			<div className="flex items-start justify-between gap-2">
				{labelNode}
				<MenuButton menu={menu} onMenu={onMenu} menuLabel={menuLabel} />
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
					{chartStyle === "area" ? iconNode : null}
					{labelNode}
				</span>
				<MenuButton menu={menu} onMenu={onMenu} menuLabel={menuLabel} />
			</div>
		);
		middle = (
			<div className="flex flex-wrap items-end justify-between gap-x-1 gap-y-4">
				<div
					className={cx(
						// The chart goes below only when the figure does not fit at its side
						"flex max-w-full min-w-min flex-1",
						chartStyle === "area" ? "flex-wrap items-baseline gap-x-2" : "flex-col gap-2",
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
				<MenuButton menu={menu} onMenu={onMenu} menuLabel={menuLabel} />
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
						<MenuButton menu={menu} onMenu={onMenu} menuLabel={menuLabel} />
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
				<MenuButton menu={menu} onMenu={onMenu} menuLabel={menuLabel} />
			</div>
		) : null;
		middle = (
			<div className="flex flex-col gap-1">
				<span className="flex items-start justify-between gap-2">
					{labelNode}
					{icon ? null : <MenuButton menu={menu} onMenu={onMenu} menuLabel={menuLabel} />}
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
				// Borde de verdad y no sombra interior: los hijos con fondo taparían la sombra
				"flex flex-col overflow-hidden rounded-xl border border-solid border-secondary bg-primary font-body shadow-xs",
				header && "bg-secondary",
				className,
			)}
		>
			{header ? (
				<div className="flex items-center justify-between gap-2 px-5 py-2.5">
					{labelNode}
					<MenuButton menu={menu} onMenu={onMenu} menuLabel={menuLabel} />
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
