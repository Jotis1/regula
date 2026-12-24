"use client";

// Lo común de `PieChart` y `ActivityGauge`: el dibujo redondo, su centro y la lista de valores, que se resaltan a la vez.
import { type KeyboardEvent, type PointerEvent, type ReactNode, useRef, useState } from "react";
import { useMessages } from "../components/RegulaMessages.js";
import { ChartTable } from "./chart.js";
import { ChartTip } from "./chart-tip.js";
import { cx } from "./cx.js";
import { useWidth } from "./use-width.js";

export interface RoundPart {
	name: string;
	color: string;
	/** Valor ya formateado; sin él, la lista enseña solo el porcentaje. */
	value?: string;
	percent: string;
}

export function RoundChart({
	name,
	size,
	parts,
	columns,
	cells,
	legend,
	interactive,
	selected,
	onSelect,
	partAt,
	tipAt,
	center,
	detail,
	children,
	className,
}: {
	name: string;
	/** Lado del dibujo en px. */
	size: number;
	parts: RoundPart[];
	/** Cabeceras y valores de la tabla para lectores. */
	columns: string[];
	cells: string[];
	legend: false | "bottom" | "right";
	interactive: boolean;
	selected: number | null;
	onSelect: (next: number | null) => void;
	/** La parte que hay en un punto, medido en px desde el centro; -1 si no hay ninguna. */
	partAt: (x: number, y: number) => number;
	/** Si el centro no tiene sitio para el dato, dónde sale su burbuja. */
	tipAt?: (index: number) => { x: number; y: number };
	/** Lo que hay en el centro cuando no se mira ninguna parte. */
	center?: ReactNode;
	/** El dato de la parte que se mira, para el centro. */
	detail: (part: RoundPart) => ReactNode;
	/** El dibujo, según la parte que se mira. */
	children: (active: number | null) => ReactNode;
	className?: string;
}) {
	const m = useMessages();
	const dial = useRef<HTMLDivElement>(null);
	const { ready } = useWidth(dial, size);
	const live = interactive && ready && parts.length > 0;
	const [hover, setHover] = useState<number | null>(null);
	const inRange = (i: number | null) => (i !== null && i >= 0 && i < parts.length ? i : null);
	const chosen = inRange(selected);
	const active = (live ? inRange(hover) : null) ?? chosen;
	const part = active === null ? undefined : parts[active];

	const pick = (i: number) => {
		onSelect(i < 0 || i === chosen ? null : i);
		setHover(null);
	};
	const hit = (e: PointerEvent | React.MouseEvent) => {
		const box = e.currentTarget.getBoundingClientRect();
		const k = box.width ? size / box.width : 1;
		return partAt((e.clientX - box.left) * k - size / 2, (e.clientY - box.top) * k - size / 2);
	};
	const onKeyDown = (e: KeyboardEvent) => {
		const n = parts.length;
		const current = active ?? 0;
		const next = {
			ArrowRight: (current + 1) % n,
			ArrowDown: (current + 1) % n,
			ArrowLeft: (current - 1 + n) % n,
			ArrowUp: (current - 1 + n) % n,
			Home: 0,
			End: n - 1,
		}[e.key];
		if (next !== undefined) setHover(next);
		else if (e.key === "Enter" || e.key === " ") pick(current);
		else if (e.key === "Escape" && (hover !== null || chosen !== null)) pick(-1);
		else return;
		e.preventDefault();
	};

	const drawing = (
		<>
			<svg
				width={size}
				height={size}
				viewBox={`0 0 ${size} ${size}`}
				className="block overflow-visible"
				role={live ? undefined : "img"}
				aria-label={live ? undefined : name}
				aria-hidden={live || undefined}
			>
				{children(active)}
			</svg>
			<div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
				{part && !tipAt ? detail(part) : center}
			</div>
			{part && tipAt && active !== null ? (
				<ChartTip
					title={part.name}
					rows={[
						{
							color: part.color,
							value: part.value ?? part.percent,
							name: part.value && part.percent,
						},
					]}
					{...tipAt(active)}
					width={size}
				/>
			) : null}
		</>
	);
	const pointer = live
		? {
				onPointerMove: (e: PointerEvent) => {
					if (e.pointerType === "touch") return;
					const i = hit(e);
					setHover(i < 0 ? null : i);
				},
				onPointerLeave: () => setHover(null),
				onClick: (e: React.MouseEvent) => pick(hit(e)),
			}
		: undefined;

	return (
		<figure
			className={cx(
				"m-0 font-body",
				legend === "right"
					? "flex flex-row flex-wrap items-center gap-x-6 gap-y-4"
					: "inline-flex flex-col items-center gap-4",
				className,
			)}
		>
			{live && !legend ? (
				// Sin lista no hay botones: el dibujo es el control
				<div
					ref={dial}
					role="application"
					aria-label={name}
					// biome-ignore lint/a11y/noNoninteractiveTabindex: es un control: se recorre con las flechas
					tabIndex={0}
					className="relative shrink-0 cursor-pointer rounded-full outline-none focus-visible:shadow-focus-ring"
					style={{ width: size, height: size }}
					{...pointer}
					onFocus={(e) => {
						if (e.currentTarget.matches(":focus-visible")) setHover(chosen ?? 0);
					}}
					onBlur={() => setHover(null)}
					onKeyDown={onKeyDown}
				>
					{drawing}
				</div>
			) : (
				<div
					ref={dial}
					className={cx("relative shrink-0", live && "cursor-pointer")}
					style={{ width: size, height: size }}
					{...pointer}
				>
					{drawing}
				</div>
			)}
			{legend ? (
				<ul
					className={cx(
						"m-0 min-w-[180px] list-none p-0",
						legend === "right" ? "flex-1" : "w-full",
					)}
				>
					{parts.map((p, i) => {
						const row = (
							<>
								<span
									aria-hidden="true"
									className="size-2 shrink-0 rounded-full"
									style={{ background: p.color }}
								/>
								<span className="min-w-0 flex-1 truncate text-left">{p.name}</span>
								{p.value === undefined ? null : (
									<span className="tabular-nums">{p.value}</span>
								)}
								<span className="min-w-10 text-right tabular-nums">{p.percent}</span>
							</>
						);
						const box =
							"flex min-h-9 w-full items-center gap-2.5 px-2 text-sm text-tertiary pointer-coarse:min-h-11";
						return (
							// biome-ignore lint/suspicious/noArrayIndexKey: los nombres pueden repetirse; el orden es fijo
							<li key={i}>
								{live ? (
									<button
										type="button"
										aria-pressed={i === chosen}
										className={cx(
											box,
											"cursor-pointer rounded-md outline-none focus-visible:shadow-focus-ring",
											i === active && "bg-tertiary text-primary",
										)}
										onClick={() => pick(i)}
										onPointerEnter={(e) => e.pointerType === "mouse" && setHover(i)}
										onPointerLeave={() => setHover(null)}
										onFocus={(e) =>
											e.currentTarget.matches(":focus-visible") && setHover(i)
										}
										onBlur={() => setHover(null)}
										onKeyDown={(e) => {
											if (e.key === "Escape" && chosen !== null) pick(-1);
										}}
									>
										{row}
									</button>
								) : (
									<div className={box}>{row}</div>
								)}
							</li>
						);
					})}
				</ul>
			) : null}
			{live && !legend ? (
				<span className="sr-only" aria-live="polite">
					{part ? [part.name, part.value, part.percent].filter(Boolean).join(", ") : ""}
				</span>
			) : null}
			<ChartTable
				caption={name}
				columns={columns.length ? columns : [m.chart.series, m.chart.value]}
				rows={parts.map((p, i) => ({ label: p.name, values: [cells[i] ?? ""] }))}
			/>
		</figure>
	);
}
