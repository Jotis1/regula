"use client";

// What `PieChart` and `ActivityGauge` share: the round drawing, its centre and the list of values, lit together.
import { ChevronLeft, ChevronRight } from "@untitledui/icons";
import { type KeyboardEvent, type PointerEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { useMessages } from "../components/RegulaMessages.js";
import { ChartTable, partForKey } from "./chart.js";
import { ChartTip, useTapOutside } from "./chart-tip.js";
import { cx } from "./cx.js";
import { useIsoLayoutEffect, useWidth } from "./use-width.js";

export interface RoundPart {
	name: string;
	color: string;
	/** Value already formatted; without it, the list shows only the percentage. */
	value?: string;
	percent: string;
	/** A group of parts: pressing it calls `onOpen` instead of selecting it. */
	opens?: boolean;
}

/**
 * One line of the centre, that gets smaller until it fits. `base` and `room` are its size and its place, as a fraction of
 * the side of the drawing. A text has its size worked out on the server too.
 */
export function FitText({
	base,
	room,
	className,
	children,
}: {
	base: number;
	room: number;
	className?: string;
	children: ReactNode;
}) {
	const ref = useRef<HTMLSpanElement>(null);
	const text = typeof children === "string" || typeof children === "number" ? String(children) : null;
	const guess = text ? Math.min(base, room / (text.length * 0.56)) : base;
	const size = (v: number) => `max(12px, ${(v * 100).toFixed(2)}cqw)`;
	useIsoLayoutEffect(() => {
		const el = ref.current;
		if (!el) return;
		el.style.fontSize = size(guess);
		const over = el.scrollWidth / el.clientWidth;
		if (over > 1) el.style.fontSize = size(guess / over);
	});
	return (
		<span
			ref={ref}
			className={cx(text && "truncate", className)}
			style={{ fontSize: size(guess), maxWidth: `${(room * 100).toFixed(2)}cqw` }}
		>
			{children}
		</span>
	);
}

const ROW = "relative flex min-h-7 w-full items-center gap-2.5 px-2 py-1 text-sm text-tertiary";

export function RoundChart({
	name,
	size,
	parts,
	columns,
	rows,
	listRows,
	legend,
	interactive,
	selected,
	onSelect,
	onOpen,
	onBack,
	empty,
	partAt,
	tipAt,
	center,
	detail,
	children,
	className,
}: {
	name: string;
	/** Side of the drawing in px. */
	size: number;
	parts: RoundPart[];
	/** Headers and values of the table for screen readers. */
	columns: string[];
	rows: { label: string; value: string }[];
	/** Rows to keep for the list, so that opening a group does not move the page. */
	listRows?: number;
	legend: false | "bottom" | "right";
	interactive: boolean;
	selected: number | null;
	onSelect: (next: number | null) => void;
	/** Opens the group. */
	onOpen?: () => void;
	/** Leaves the open group; without it, none is open. */
	onBack?: () => void;
	/** What goes in the centre when there is no data. */
	empty?: ReactNode;
	/** The part at a point, measured in px from the centre; -1 if there is none. */
	partAt: (x: number, y: number) => number;
	/** If the centre has no room for the figure, where its bubble comes out. */
	tipAt?: (index: number) => { x: number; y: number };
	/** What is in the centre when no part is being looked at. */
	center?: ReactNode;
	/** The figure of the part being looked at, for the centre. */
	detail: (part: RoundPart) => ReactNode;
	/** The drawing, depending on the part being looked at. */
	children: (active: number | null) => ReactNode;
	className?: string;
}) {
	const m = useMessages();
	const dial = useRef<HTMLDivElement>(null);
	const list = useRef<HTMLUListElement>(null);
	const { width, ready } = useWidth(dial, size);
	const live = interactive && ready && parts.length > 0 && empty === undefined;
	const [hover, setHover] = useState<number | null>(null);
	const inRange = (i: number | null) => (i !== null && i >= 0 && i < parts.length ? i : null);
	const chosen = inRange(selected);
	const active = (live ? inRange(hover) : null) ?? chosen;
	const part = active === null ? undefined : parts[active];

	/** Where the focus goes once the list has changed. A state, to arrive with the change and not with a render before. */
	const [moved, setMoved] = useState<{ to: "back" | "group" }>();
	useEffect(() => {
		if (moved)
			list.current?.querySelector<HTMLElement>(`[data-${moved.to}]`)?.focus({ preventScroll: true });
	}, [moved]);
	const back = () => {
		setMoved({ to: "group" });
		setHover(null);
		onBack?.();
	};
	useTapOutside(dial, live && !legend && !!onBack, back);

	const pick = (i: number) => {
		if (parts[i]?.opens) {
			setMoved({ to: "back" });
			setHover(null);
			onOpen?.();
			return;
		}
		if (i < 0 && chosen === null && onBack) return back();
		onSelect(i < 0 || i === chosen ? null : i);
		setHover(null);
	};
	const hit = (e: PointerEvent | React.MouseEvent) => {
		const box = e.currentTarget.getBoundingClientRect();
		const k = box.width ? size / box.width : 1;
		return partAt((e.clientX - box.left) * k - size / 2, (e.clientY - box.top) * k - size / 2);
	};
	const onKeyDown = (e: KeyboardEvent) => {
		const current = active ?? 0;
		const next = partForKey(e.key, current, parts.length);
		if (next !== undefined) setHover(next);
		else if (e.key === "Enter" || e.key === " ") {
			pick(current);
			// The keyboard goes on from the first of the group
			if (parts[current]?.opens) setHover(0);
		} else if (e.key === "Escape" && (hover !== null || chosen !== null || onBack)) {
			pick(-1);
			// What closes is the group, not the window around it
			if (onBack) e.stopPropagation();
		} else return;
		e.preventDefault();
	};

	const onRowKey = (e: KeyboardEvent) => {
		if (e.key !== "Escape" || (chosen === null && !onBack)) return;
		if (onBack) e.stopPropagation();
		pick(-1);
	};

	const drawing = (
		<>
			<svg
				viewBox={`0 0 ${size} ${size}`}
				className="block size-full overflow-visible"
				role={live ? undefined : "img"}
				aria-label={live ? undefined : name}
				aria-hidden={live || undefined}
			>
				{children(active)}
			</svg>
			<div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
				{empty !== undefined ? (
					<span className="px-2 text-sm text-tertiary">{empty}</span>
				) : part && !tipAt ? (
					detail(part)
				) : onBack && !legend && !tipAt ? (
					<span className="inline-flex items-center gap-1 text-sm font-semibold text-secondary">
						<ChevronLeft aria-hidden="true" className="size-4" />
						{m.chart.back}
					</span>
				) : (
					center
				)}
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
					x={(tipAt(active).x * width) / size}
					y={(tipAt(active).y * width) / size}
					width={width}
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

	// Every row leaves the place of the arrow of the group, so that the figures stay in line
	const row = cx(ROW, (onBack || parts.some((p) => p.opens)) && "pr-6");
	const dialBox = "@container relative aspect-square max-w-full shrink-0";

	return (
		<figure
			className={cx(
				"m-0 max-w-full font-body",
				legend === "right"
					? "flex flex-row flex-wrap items-center gap-x-6 gap-y-4"
					: "inline-flex flex-col items-center gap-4",
				className,
			)}
		>
			{live && !legend ? (
				// Without a list there are no buttons: the drawing is the control
				<div
					ref={dial}
					role="application"
					aria-label={name}
					// biome-ignore lint/a11y/noNoninteractiveTabindex: it is a control: the arrow keys go through it
					tabIndex={0}
					className={cx(
						dialBox,
						"cursor-pointer rounded-full outline-none focus-visible:shadow-focus-ring",
					)}
					style={{ width: size }}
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
					className={cx(dialBox, live && "cursor-pointer")}
					style={{ width: size }}
					{...pointer}
				>
					{drawing}
				</div>
			)}
			{legend && parts.length ? (
				<ul
					ref={list}
					style={listRows ? { minHeight: `${listRows * 1.75}rem` } : undefined}
					className={cx(
						"m-0 min-w-[180px] list-none p-0",
						legend === "right" ? "flex-1" : "w-full",
					)}
				>
					{onBack ? (
						// Until there is JavaScript, only its place
						<li className="min-h-7">
							{live ? (
								<button
									type="button"
									data-back=""
									className={cx(
										row,
										"cursor-pointer rounded-md font-semibold text-secondary outline-none hover:bg-tertiary focus-visible:shadow-focus-ring",
									)}
									onClick={back}
									onKeyDown={onRowKey}
								>
									<ChevronLeft aria-hidden="true" className="-ml-1 size-4" />
									{m.chart.back}
								</button>
							) : null}
						</li>
					) : null}
					{parts.map((p, i) => {
						const content = (
							<>
								<span
									aria-hidden="true"
									className="size-2 shrink-0 rounded-full"
									style={{ backgroundColor: p.color }}
								/>
								<span className="min-w-0 flex-1 text-left wrap-anywhere">{p.name}</span>
								{p.value === undefined ? null : (
									<span className="tabular-nums">{p.value}</span>
								)}
								<span className="min-w-10 text-right tabular-nums">{p.percent}</span>
								{p.opens && live ? (
									<ChevronRight aria-hidden="true" className="absolute right-1 size-4" />
								) : null}
							</>
						);
						return (
							// biome-ignore lint/suspicious/noArrayIndexKey: names can repeat; the order is fixed
							<li key={i}>
								{live ? (
									<button
										type="button"
										aria-pressed={p.opens ? undefined : i === chosen}
										data-group={p.opens ? "" : undefined}
										className={cx(
											row,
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
										onKeyDown={onRowKey}
									>
										{content}
									</button>
								) : (
									<div className={row}>{content}</div>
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
				rows={rows.map((r) => ({ label: r.label, values: [r.value] }))}
			/>
		</figure>
	);
}
