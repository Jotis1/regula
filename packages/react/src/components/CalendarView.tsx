"use client";

import { ChevronLeft, ChevronRight } from "@untitledui/icons";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { cx } from "../internal/cx.js";
import { borderOnTop } from "../internal/field.js";
import { formatMonth } from "../internal/format.js";
import { TOUCH } from "../internal/removable.js";
import { useControllable } from "../internal/use-controllable.js";
import type { Messages } from "../messages/es.js";
import { Badge, type BadgeColor, COLOR } from "./Badge.js";
import { Dropdown } from "./Dropdown.js";
import { Popover } from "./Popover.js";
import { useMessages } from "./RegulaMessages.js";

/** Something in the calendar: its day, its time and its title. */
export interface CalendarEvent {
	/** El día del evento. En las vistas de semana y día, también su hora de inicio. */
	date: Date;
	/** Yours, to know which one was pressed in `onSelectEvent`. */
	id?: string | number;
	/** The text shown on the event. */
	title: string;
	/** Hora o importe a la derecha del título (vista de mes) o bajo él (semana y día). Por defecto, la hora de inicio. */
	time?: string;
	/** Colores de `Badge`. @default "gray" */
	color?: BadgeColor;
	/**
	 * Minutos que dura, para las vistas de semana y día (el Figma pinta de 30 a 120).
	 * @default 60
	 */
	duration?: number;
}

/** What the calendar shows. */
export type CalendarViewMode = "month" | "week" | "day";

/** Los textos del calendario: claves del catálogo `es`. */
export type CalendarViewLabels = Pick<
	Messages,
	| "previousMonth"
	| "nextMonth"
	| "previousWeek"
	| "nextWeek"
	| "previousDay"
	| "nextDay"
	| "viewMonth"
	| "viewWeek"
	| "viewDay"
	| "view"
	| "today"
	| "todayDate"
	| "weekNumber"
	| "weekdaysMin"
	| "schedule"
	| "currentTime"
	| "showMore"
	| "noEvents"
	| "eventCount"
>;

export interface CalendarViewProps {
	/** The events to place on the calendar. */
	events?: CalendarEvent[];
	/** El día que se marca como hoy (por defecto, la fecha del sistema). Su hora fija la línea de la hora actual. */
	today?: Date;
	/** Mes que se ve al principio. Por defecto, el de `today`. */
	month?: Date;
	/**
	 * Eventos por día; el resto se resume como "N más…", que abre la lista del día.
	 * @default 3
	 */
	maxEvents?: number;
	/**
	 * Al pulsar un día (con ratón, o con teclado sobre su número). En el mes en estrecho no se llama: tocar un día enseña
	 * debajo su lista de eventos.
	 */
	onSelectDate?: (date: Date) => void;
	/** Vista (controlada). Con ella, `defaultView` o `onViewChange` aparece el selector de vista. */
	view?: CalendarViewMode;
	/**
	 * Vista al principio (no controlada).
	 * @default "month"
	 */
	defaultView?: CalendarViewMode;
	/** Called with the new view when the user switches between day, week and month. */
	onViewChange?: (view: CalendarViewMode) => void;
	/** Al pulsar un evento, en cualquier vista o en la lista de un día: con él, cada evento es un botón. */
	onSelectEvent?: (event: CalendarEvent) => void;
	/**
	 * Hora a la que empieza el desplazamiento de las vistas de semana y día.
	 * @default 8
	 */
	startHour?: number;
	/**
	 * Horas que se pintan en las vistas de semana y día, de la primera a la última (por ejemplo `[8, 18]` para el horario
	 * de oficina). Los eventos fuera de ese tramo no se ven.
	 * @default [0, 24]
	 */
	hours?: [number, number];
	/** Panel a la derecha de la vista de día (el mini calendario o el detalle del evento del Figma). */
	aside?: ReactNode;
	/**
	 * Level of the heading of the title. It does not change how it looks.
	 * @default 3
	 */
	headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
	/** Text under the heading, such as the number of events. */
	subtitle?: ReactNode;
	/** Acciones a la derecha de la cabecera, como "Nuevo evento". */
	actions?: ReactNode;
	/** Textos que trae el componente, para sustituirlos. */
	labels?: Partial<CalendarViewLabels>;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

const HOUR = 96; // px por hora, como el Figma
const day0 = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const same = (a: Date, b: Date) => a.getTime() === b.getTime();
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
// La semana empieza en lunes
const weekStart = (d: Date) => addDays(d, -((d.getDay() + 6) % 7));
const minutesOf = (d: Date) => d.getHours() * 60 + d.getMinutes();
const clock = (min: number) =>
	`${String(Math.floor(min / 60) % 24).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
const DAY = 24 * 60;
// Rounded: a day is not always 24 hours long
const daysBetween = (a: Date, b: Date) => Math.round((day0(b).getTime() - day0(a).getTime()) / 86400000);
const NAV =
	"inline-flex h-10 cursor-pointer items-center gap-2 border-0 border-l border-primary bg-primary px-3 py-2.5 font-body text-sm font-semibold text-secondary first:border-l-0 hover:bg-primary_hover hover:text-secondary_hover focus-visible:relative focus-visible:z-10 focus-visible:shadow-focus-ring focus-visible:outline-none [&_svg]:text-fg-quaternary";
const longDate = (d: Date, locale: string) =>
	new Intl.DateTimeFormat(locale, { weekday: "long", day: "numeric", month: "long" }).format(d);
const shortDate = (d: Date, locale: string) =>
	new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric" })
		.format(d)
		.replace(/\./g, "");
const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const weekdayShort = (d: Date, locale: string) =>
	capital(new Intl.DateTimeFormat(locale, { weekday: "short" }).format(d).replace(".", ""));

/** Número de semana ISO. */
function isoWeek(d: Date): number {
	const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
	t.setUTCDate(t.getUTCDate() + 4 - (t.getUTCDay() || 7));
	const jan1 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
	return Math.ceil(((t.getTime() - jan1.getTime()) / 86400000 + 1) / 7);
}

interface Placed {
	/** The event being placed. */
	event: CalendarEvent;
	/** Its whole time, also when it goes past midnight and only a part is seen here. */
	hours: string;
	/** Start of the event, as a position along the time axis. */
	start: number;
	/** End of the event, as a position along the time axis. */
	end: number;
	/** Which of the parallel columns the event takes, from 0. */
	lane: number;
	/** How many parallel columns the overlapping events need. */
	lanes: number;
}

/**
 * Eventos de un día con su hueco: los que se pisan se reparten el ancho de la columna. El que pasa de medianoche sigue al
 * día siguiente.
 */
function layoutDay(events: CalendarEvent[], day: Date): Placed[] {
	const items = events
		.map((event) => {
			const time = minutesOf(event.date);
			const length = Math.max(15, event.duration ?? 60);
			const from = time - daysBetween(event.date, day) * DAY;
			const start = Math.max(0, from);
			return {
				event,
				hours: `${clock(time)}-${clock(time + length)}`,
				start,
				end: Math.min(DAY, from + length),
			};
		})
		.filter(({ start, end }) => start < DAY && end > 0)
		// So that what is left of it after midnight can be seen
		.map((it) => ({ ...it, end: Math.min(DAY, Math.max(it.end, it.start + 15)) }))
		.sort((a, b) => a.start - b.start || b.end - a.end);
	const out: Placed[] = [];
	let cluster: Placed[] = [];
	let laneEnds: number[] = [];
	let clusterEnd = -1;
	const flush = () => {
		for (const p of cluster) p.lanes = laneEnds.length;
		out.push(...cluster);
		cluster = [];
		laneEnds = [];
	};
	for (const it of items) {
		if (it.start >= clusterEnd && cluster.length) flush();
		let lane = laneEnds.findIndex((end) => end <= it.start);
		if (lane === -1) lane = laneEnds.length;
		laneEnds[lane] = it.end;
		clusterEnd = Math.max(clusterEnd, it.end);
		cluster.push({ ...it, lane, lanes: 1 });
	}
	flush();
	return out;
}

const GRID_LINES = {
	backgroundImage:
		"repeating-linear-gradient(to bottom, transparent 0, transparent 47px, var(--border-secondary) 47px, var(--border-secondary) 48px)",
};

function EventBlock({
	placed,
	origin,
	onSelect,
}: {
	placed: Placed;
	origin: number;
	onSelect?: (e: CalendarEvent) => void;
}) {
	const { event, hours, start, end, lane, lanes } = placed;
	const label = `${event.title}, ${hours}`;
	const height = ((end - start) / 60) * HOUR - 4;
	const body = (
		<>
			<span className="max-w-full truncate" aria-hidden="true">
				{event.title}
			</span>
			{end - start >= 45 ? (
				<span className="font-normal tabular-nums" aria-hidden="true">
					{/* What is left of it after midnight says its whole time */}
					{event.time ?? (hours.startsWith(clock(start)) ? clock(start) : hours)}
				</span>
			) : null}
		</>
	);
	return (
		<li
			aria-label={onSelect ? undefined : label}
			title={event.title}
			style={{
				top: ((start - origin) / 60) * HOUR + 2,
				height,
				left: `calc(${(lane / lanes) * 100}% + 2px)`,
				width: `calc(${100 / lanes}% - 4px)`,
			}}
			className={cx(
				"absolute m-0 min-w-0 list-none overflow-hidden rounded-lg font-body text-xs font-semibold inset-ring",
				COLOR[event.color ?? "gray"].badge,
			)}
		>
			{onSelect ? (
				<button
					type="button"
					aria-label={label}
					onClick={() => onSelect(event)}
					className="flex size-full min-w-0 cursor-pointer flex-col items-start gap-0.5 border-0 bg-transparent px-2 py-1 text-left font-[inherit] text-[inherit] focus-visible:shadow-focus-ring focus-visible:outline-none"
				>
					{body}
				</button>
			) : (
				<div className="flex size-full min-w-0 flex-col items-start gap-0.5 px-2 py-1">{body}</div>
			)}
		</li>
	);
}

/** Up to three dots with the colors of the events of a day, on a phone. */
function Dots({ events }: { events: CalendarEvent[] }) {
	return (
		<span className="flex h-1.5 gap-0.75 @xl:hidden">
			{events.slice(0, 3).map((e, k) => (
				// biome-ignore lint/suspicious/noArrayIndexKey: son puntos, sin nombre propio
				<span key={k} className={cx("size-1.5 rounded-full", COLOR[e.color ?? "gray"].dot)} />
			))}
		</span>
	);
}

/** The events of one day, one under the other: under the month on a phone and in «N más…». */
function DayList({
	events,
	onSelect,
	t,
}: {
	events: CalendarEvent[];
	onSelect?: (e: CalendarEvent) => void;
	t: Messages;
}) {
	if (!events.length) return <p className="m-0 text-sm text-tertiary">{t.noEvents}</p>;
	return (
		<ul className="m-0 flex list-none flex-col p-0">
			{events.map((event, k) => {
				// At 00:00 there is only a day, with no time
				const time = event.time ?? (minutesOf(event.date) ? clock(minutesOf(event.date)) : undefined);
				const body = (
					<>
						<span
							aria-hidden="true"
							className={cx(
								"mt-1.5 size-2 flex-none rounded-full",
								COLOR[event.color ?? "gray"].dot,
							)}
						/>
						{time ? <span className="flex-none text-tertiary tabular-nums">{time}</span> : null}{" "}
						<span className="min-w-0 font-medium text-primary wrap-anywhere">{event.title}</span>
					</>
				);
				return (
					// biome-ignore lint/suspicious/noArrayIndexKey: varios eventos pueden compartir título
					<li key={k} className="text-sm">
						{onSelect ? (
							<button
								type="button"
								onClick={() => onSelect(event)}
								className="-mx-2 flex w-[calc(100%+16px)] cursor-pointer gap-2 rounded-md border-0 bg-transparent px-2 py-1.5 text-left font-body text-sm hover:bg-primary_hover focus-visible:shadow-focus-ring focus-visible:outline-none"
							>
								{body}
							</button>
						) : (
							<div className="flex gap-2 py-1.5">{body}</div>
						)}
					</li>
				);
			})}
		</ul>
	);
}

/** «N más…»: opens all the events of the day. */
function MoreEvents({
	day,
	hidden,
	events,
	onSelect,
	t,
}: {
	day: Date;
	hidden: number;
	events: CalendarEvent[];
	onSelect?: (e: CalendarEvent) => void;
	t: Messages;
}) {
	const [open, setOpen] = useState(false);
	return (
		<Popover
			open={open}
			onOpenChange={setOpen}
			title={capital(longDate(day, t.locale))}
			trigger={
				<button
					type="button"
					className={cx(
						TOUCH,
						"w-full cursor-pointer rounded-sm border-0 bg-transparent px-2 py-0 text-left font-body text-xs font-semibold text-quaternary hover:text-tertiary focus-visible:shadow-focus-ring focus-visible:outline-none",
					)}
				>
					{t.showMore(hidden)}
				</button>
			}
		>
			<DayList
				t={t}
				events={events}
				onSelect={
					onSelect &&
					((e) => {
						setOpen(false);
						onSelect(e);
					})
				}
			/>
		</Popover>
	);
}

function TimeGrid({
	days,
	events,
	now,
	today,
	startHour,
	hours,
	onSelectEvent,
	selected,
	hideOthersOnMobile,
	t,
}: {
	days: Date[];
	events: CalendarEvent[];
	now: Date;
	today: Date;
	startHour: number;
	hours: [number, number];
	onSelectEvent?: (e: CalendarEvent) => void;
	selected: Date;
	hideOthersOnMobile: boolean;
	t: Messages;
}) {
	const scroller = useRef<HTMLElement>(null);
	const [from, to] = hours;
	// Depends on `from`, not on `hours`: the default array is a new one on every render
	useEffect(() => {
		if (scroller.current) scroller.current.scrollTop = Math.max(0, (startHour - from - 0.5) * HOUR);
	}, [startHour, from]);
	const origin = from * 60;
	const nowMin = minutesOf(now);
	const nowShown = days.some((d) => same(d, today)) && nowMin >= origin && nowMin <= to * 60;
	return (
		<section
			ref={scroller}
			// biome-ignore lint/a11y/noNoninteractiveTabindex: zona que se desplaza; con el teclado tiene que poder enfocarse para moverla
			tabIndex={0}
			aria-label={t.schedule}
			className="max-h-[640px] overflow-y-auto focus-visible:shadow-focus-ring focus-visible:outline-none"
		>
			<div className="relative flex overflow-hidden" style={{ height: (to - from) * HOUR }}>
				<div className="relative w-12 flex-none bg-secondary @xl:w-16" aria-hidden="true">
					{Array.from({ length: Math.max(0, to - from - 1) }, (_, i) => (
						<span
							// biome-ignore lint/suspicious/noArrayIndexKey: las horas son posiciones fijas
							key={i}
							style={{ top: (i + 1) * HOUR }}
							className={cx(
								"absolute right-2 -translate-y-1/2 text-xs font-medium text-quaternary",
								// The current time is written there: the two do not fit within a line of text
								nowShown && Math.abs((from + i + 1) * 60 - nowMin) < 12 && "invisible",
							)}
						>
							{clock((from + i + 1) * 60)}
						</span>
					))}
				</div>
				<div className="flex min-w-0 flex-1">
					{days.map((d) => {
						const placed = layoutDay(events, d);
						return (
							<ul
								key={d.getTime()}
								aria-label={longDate(d, t.locale)}
								style={GRID_LINES}
								className={cx(
									"relative m-0 min-w-0 flex-1 list-none border-0 border-l border-solid border-secondary p-0",
									hideOthersOnMobile && !same(d, selected) && "@max-xl:hidden",
								)}
							>
								{placed.map((p, k) => (
									// biome-ignore lint/suspicious/noArrayIndexKey: varios eventos pueden compartir título
									<EventBlock key={k} placed={p} origin={origin} onSelect={onSelectEvent} />
								))}
							</ul>
						);
					})}
				</div>
				{nowShown ? (
					// biome-ignore lint/a11y/useSemanticElements: la línea lleva dentro la hora y el punto, un <hr> no puede
					<div
						role="separator"
						aria-orientation="horizontal"
						aria-label={t.currentTime(clock(nowMin))}
						data-now-line=""
						style={{ top: ((nowMin - origin) / 60) * HOUR }}
						className="pointer-events-none absolute inset-x-0 z-10 flex -translate-y-1/2 items-center"
					>
						<span className="w-12 flex-none bg-secondary pr-2 text-right text-xs font-medium text-brand-secondary @xl:w-16">
							{clock(nowMin)}
						</span>
						<span className="-ml-1 size-2 flex-none rounded-full bg-brand-solid" />
						<span className="h-px flex-1 bg-brand-solid" />
					</div>
				) : null}
			</div>
		</section>
	);
}

/** Calendario con vistas de mes, semana y día, cabecera con la fecha de hoy y navegación. */
export function CalendarView({
	events = [],
	today: todayProp,
	month,
	maxEvents = 3,
	onSelectDate,
	view: viewProp,
	defaultView = "month",
	onViewChange,
	onSelectEvent,
	startHour = 8,
	hours = [0, 24],
	aside,
	headingLevel = 3,
	subtitle,
	actions,
	labels,
	className,
}: CalendarViewProps) {
	const m = useMessages();
	const Heading = `h${headingLevel}` as "h3";
	const DayHeading = `h${Math.min(headingLevel + 1, 6)}` as "h4";
	const t = { ...m, ...labels };
	const now = todayProp ?? new Date();
	const today = day0(now);
	const startMonth = month ?? today;
	const [view, setView] = useControllable(viewProp, defaultView, onViewChange);
	const hasSelector = viewProp !== undefined || onViewChange !== undefined || defaultView !== "month";
	const [shown, setShown] = useState(() =>
		month ? new Date(startMonth.getFullYear(), startMonth.getMonth(), 1) : today,
	);
	const y = shown.getFullYear();
	const mo = shown.getMonth();
	// The day whose events are listed under the month on a phone: today or, in another month, the first
	const [picked, setPicked] = useState<Date>();
	const day = picked ?? (today.getFullYear() === y && today.getMonth() === mo ? today : new Date(y, mo, 1));
	const eventsOf = (d: Date) =>
		events.filter((e) => same(day0(e.date), d)).sort((a, b) => a.date.getTime() - b.date.getTime());
	// La semana empieza en lunes
	const lead = (new Date(y, mo, 1).getDay() + 6) % 7;
	const weeks = Math.ceil((lead + new Date(y, mo + 1, 0).getDate()) / 7);
	const cells = Array.from({ length: weeks * 7 }, (_, i) => new Date(y, mo, 1 - lead + i));
	const shortMonth = new Intl.DateTimeFormat(t.locale, { month: "short" })
		.format(today)
		.replace(".", "")
		.toUpperCase();
	const go = (d: Date) => {
		setShown(d);
		setPicked(undefined);
	};
	const step = (dir: 1 | -1) =>
		go(view === "month" ? new Date(y, mo + dir, 1) : addDays(shown, (view === "week" ? 7 : 1) * dir));
	const prevLabel = view === "week" ? t.previousWeek : view === "day" ? t.previousDay : t.previousMonth;
	const nextLabel = view === "week" ? t.nextWeek : view === "day" ? t.nextDay : t.nextMonth;
	const days =
		view === "week" ? Array.from({ length: 7 }, (_, i) => addDays(weekStart(shown), i)) : [day0(shown)];
	const title =
		view === "day"
			? new Intl.DateTimeFormat(t.locale, { day: "numeric", month: "long", year: "numeric" }).format(
					shown,
				)
			: formatMonth(shown, t.locale);
	const auto =
		view === "week"
			? `${shortDate(days[0] as Date, t.locale)} - ${shortDate(days[6] as Date, t.locale)}`
			: view === "day"
				? capital(new Intl.DateTimeFormat(t.locale, { weekday: "long" }).format(shown))
				: undefined;
	const sub = subtitle ?? auto;
	const viewLabels: Record<CalendarViewMode, string> = {
		month: t.viewMonth,
		week: t.viewWeek,
		day: t.viewDay,
	};

	return (
		<div
			className={cx(
				// Se adapta al ancho del propio calendario, no al de la ventana
				"@container w-full overflow-hidden rounded-xl border border-secondary bg-primary font-body shadow-xs",
				className,
			)}
		>
			<div className="flex flex-wrap items-center gap-4 px-6 py-5 shadow-[inset_0_-1px_0_var(--border-secondary)]">
				<div
					aria-hidden="true"
					className="flex w-16 flex-col overflow-hidden rounded-lg border border-secondary text-center"
				>
					<span className="bg-secondary py-1 text-xs font-semibold text-quaternary">
						{shortMonth}
					</span>
					<strong className="pt-0.5 pb-1 text-lg font-bold text-brand-secondary">
						{today.getDate()}
					</strong>
				</div>
				{/* On a phone the title takes what is left at the side of the date, and the buttons go below */}
				<div className="flex-1 @max-md:basis-[calc(100%-5rem)]">
					{view === "month" ? (
						<Heading className="m-0 text-lg font-semibold text-primary" aria-live="polite">
							{title}
						</Heading>
					) : (
						<div className="flex items-center gap-2 @max-md:flex-wrap">
							<Heading
								className="m-0 whitespace-nowrap @max-md:whitespace-normal text-lg font-semibold text-primary"
								aria-live="polite"
							>
								{title}
							</Heading>
							<Badge size="sm" type="badge" color="gray">
								{t.weekNumber(isoWeek(shown))}
							</Badge>
						</div>
					)}
					{sub ? <p className="m-0 text-sm text-tertiary">{sub}</p> : null}
				</div>
				<div
					className={cx(
						"inline-flex rounded-lg shadow-[var(--shadow-xs-skeuomorphic),inset_0_0_0_1px_var(--border-primary)]",
						borderOnTop,
					)}
				>
					<button type="button" aria-label={prevLabel} className={NAV} onClick={() => step(-1)}>
						<ChevronLeft size={20} />
					</button>
					<button type="button" className={NAV} onClick={() => go(today)}>
						{t.today}
					</button>
					<button type="button" aria-label={nextLabel} className={NAV} onClick={() => step(1)}>
						<ChevronRight size={20} />
					</button>
				</div>
				{hasSelector ? (
					<Dropdown
						label={viewLabels[view]}
						aria-label={t.view}
						items={(["month", "week", "day"] as const).map((v) => ({
							label: viewLabels[v],
							value: v,
						}))}
						selectedValue={view}
						onSelectionChange={(v) => setView(v as CalendarViewMode)}
					/>
				) : null}
				{actions ?? null}
			</div>
			{view === "month" ? (
				<>
					<table className="w-full table-fixed border-collapse">
						<thead>
							<tr>
								{t.weekdaysMin.map((d) => (
									<th
										key={d}
										scope="col"
										className="bg-secondary p-2 text-center text-xs font-semibold text-tertiary shadow-[inset_0_-1px_0_var(--border-secondary)]"
									>
										{d}
									</th>
								))}
							</tr>
						</thead>
						<tbody>
							{Array.from({ length: weeks }, (_, w) => (
								// biome-ignore lint/suspicious/noArrayIndexKey: las semanas del mes son posiciones fijas
								<tr key={w}>
									{cells.slice(w * 7, w * 7 + 7).map((c) => {
										const list = eventsOf(c);
										const out = c.getMonth() !== mo;
										const isToday = same(c, today);
										const label = isToday
											? t.todayDate(longDate(c, t.locale))
											: longDate(c, t.locale);
										const number = cx(
											"inline-flex size-6 items-center justify-center rounded-full text-xs",
											isToday
												? "bg-brand-solid font-semibold text-white"
												: out
													? "font-medium text-quaternary"
													: "font-semibold text-secondary",
										);
										return (
											// biome-ignore lint/a11y/useKeyWithClickEvents: con teclado se elige con el botón del número
											<td
												key={c.getTime()}
												onClick={
													onSelectDate
														? (e) => {
																// Not from a button of the cell, nor from the list it opens
																const at = e.target as Element;
																if (
																	e.currentTarget.contains(at) &&
																	!at.closest("button")
																)
																	onSelectDate(c);
															}
														: undefined
												}
												className={cx(
													"h-28 min-w-0 p-2 align-top shadow-[inset_-1px_-1px_0_var(--border-secondary)] @max-xl:h-13 @max-xl:p-0 @max-xl:shadow-none",
													out ? "bg-secondary @max-xl:bg-primary" : "bg-primary",
													onSelectDate && "cursor-pointer",
												)}
											>
												<button
													type="button"
													aria-label={`${label}, ${list.length ? t.eventCount(list.length) : t.noEvents}`}
													aria-pressed={same(c, day)}
													onClick={() => setPicked(c)}
													className="hidden size-full cursor-pointer flex-col items-center gap-1 rounded-md border-0 bg-transparent px-0 pt-1.5 pb-1 font-body focus-visible:shadow-focus-ring focus-visible:outline-none @max-xl:flex"
												>
													<span
														className={cx(
															"inline-flex size-7 items-center justify-center rounded-full text-sm transition-colors duration-100",
															same(c, day)
																? "bg-brand-solid font-semibold text-white"
																: isToday
																	? "font-semibold text-brand-secondary"
																	: out
																		? "font-medium text-quaternary"
																		: "font-medium text-secondary",
														)}
													>
														{c.getDate()}
													</span>
													<Dots events={list} />
												</button>
												<div className="flex min-w-0 flex-col gap-1 @max-xl:hidden">
													{onSelectDate ? (
														<button
															type="button"
															aria-label={label}
															onClick={(e) => {
																e.stopPropagation();
																onSelectDate(c);
															}}
															className={cx(
																number,
																"cursor-pointer border-0 p-0 focus-visible:shadow-focus-ring focus-visible:outline-none",
																!isToday && "bg-transparent",
															)}
														>
															{c.getDate()}
														</button>
													) : (
														<span className={number}>
															<span aria-hidden="true">{c.getDate()}</span>
															<span className="sr-only">{label}</span>
														</span>
													)}
													{list.slice(0, maxEvents).map((e, k) => {
														const Chip = onSelectEvent ? "button" : "div";
														return (
															<Chip
																// biome-ignore lint/suspicious/noArrayIndexKey: varios eventos pueden compartir título
																key={k}
																type={onSelectEvent && "button"}
																onClick={
																	onSelectEvent && (() => onSelectEvent(e))
																}
																title={e.title}
																className={cx(
																	"flex min-w-0 justify-between gap-1 rounded-md px-2 py-1 text-xs font-semibold inset-ring",
																	COLOR[e.color ?? "gray"].badge,
																	onSelectEvent &&
																		"cursor-pointer border-0 text-left font-body hover:brightness-95 focus-visible:shadow-focus-ring focus-visible:outline-none dark:hover:brightness-125",
																)}
															>
																<span className="truncate">{e.title}</span>
																{e.time ? (
																	<span className="flex-none font-normal tabular-nums">
																		{e.time}
																	</span>
																) : null}
															</Chip>
														);
													})}
													{list.length > maxEvents ? (
														<MoreEvents
															t={t}
															day={c}
															hidden={list.length - maxEvents}
															events={list}
															onSelect={onSelectEvent}
														/>
													) : null}
												</div>
											</td>
										);
									})}
								</tr>
							))}
						</tbody>
					</table>
					<div
						aria-live="polite"
						className="hidden border-t border-secondary px-6 pt-4 pb-5 @max-xl:block"
					>
						<DayHeading className="m-0 mb-2 text-sm font-semibold text-primary">
							{capital(longDate(day, t.locale))}
						</DayHeading>
						<DayList t={t} events={eventsOf(day)} onSelect={onSelectEvent} />
					</div>
				</>
			) : (
				<div className={cx(view === "day" && aside ? "flex flex-col lg:flex-row" : undefined)}>
					<div className="min-w-0 flex-1">
						{view === "week" ? (
							<div className="grid grid-cols-7 shadow-[inset_0_-1px_0_var(--border-secondary)] @xl:grid-cols-[4rem_repeat(7,minmax(0,1fr))]">
								<div className="@max-xl:hidden" />
								{days.map((d) => {
									const isToday = same(d, today);
									const label = isToday
										? t.todayDate(longDate(d, t.locale))
										: longDate(d, t.locale);
									const isShown = same(d, day0(shown));
									const list = eventsOf(d);
									return (
										<div
											key={d.getTime()}
											className="relative flex flex-col items-center gap-1 border-0 border-l border-solid border-secondary py-2 text-xs font-medium text-tertiary first:border-l-0 @xl:flex-row @xl:justify-center @xl:gap-1.5"
										>
											<span aria-hidden="true">{weekdayShort(d, t.locale)}</span>
											<button
												type="button"
												aria-label={`${label}, ${list.length ? t.eventCount(list.length) : t.noEvents}`}
												aria-pressed={isShown}
												onClick={() => {
													setShown(d);
													onSelectDate?.(d);
												}}
												className={cx(
													"inline-flex size-6 cursor-pointer items-center justify-center rounded-full border-0 p-0 text-xs font-semibold focus-visible:shadow-focus-ring focus-visible:outline-none",
													// On a phone the whole box is touched, and the circle marks the day that is seen
													"@max-xl:after:absolute @max-xl:after:inset-0",
													isToday
														? "bg-brand-solid text-white"
														: "bg-transparent text-secondary",
													isShown
														? "@max-xl:bg-brand-solid @max-xl:text-white"
														: isToday &&
																"@max-xl:bg-transparent @max-xl:text-brand-secondary",
												)}
											>
												{d.getDate()}
											</button>
											<Dots events={list} />
										</div>
									);
								})}
							</div>
						) : null}
						<TimeGrid
							t={t}
							days={days}
							events={events}
							now={now}
							today={today}
							startHour={startHour}
							hours={hours}
							onSelectEvent={onSelectEvent}
							selected={day0(shown)}
							hideOthersOnMobile={view === "week"}
						/>
					</div>
					{view === "day" && aside ? (
						<aside className="w-full flex-none border-0 border-t border-solid border-secondary lg:w-80 lg:border-t-0 lg:border-l">
							{aside}
						</aside>
					) : null}
				</div>
			)}
		</div>
	);
}
