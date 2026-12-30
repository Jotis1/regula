"use client";

import { ChevronLeft, ChevronRight, Plus } from "@untitledui/icons";
import { type ReactNode, type RefObject, useEffect, useRef, useState } from "react";
import { cx } from "../internal/cx.js";
import { borderOnTop } from "../internal/field.js";
import { formatMonth } from "../internal/format.js";
import { Layer } from "../internal/layer.js";
import { TOUCH } from "../internal/removable.js";
import { useControllable } from "../internal/use-controllable.js";
import { useIsoLayoutEffect, useWidth } from "../internal/use-width.js";
import type { Messages } from "../messages/es.js";
import { Badge, type BadgeColor, COLOR } from "./Badge.js";
import { Button } from "./Button.js";
import { CloseButton } from "./CloseButton.js";
import { Dropdown } from "./Dropdown.js";
import { Popover } from "./Popover.js";
import { useMessages } from "./RegulaMessages.js";

/** Something in the calendar: its day, its time and its title. */
export interface CalendarEvent {
	/** The day of the event. In the week and day views, also its start time. */
	date: Date;
	/** Yours, to know which one was pressed in `onSelectEvent`. */
	id?: string | number;
	/** The text shown on the event. */
	title: string;
	/**
	 * Time or amount to the right of the title (month view) or under it (week and day). By default, the start time,
	 * except in the cells of the month view.
	 */
	time?: string;
	/** Colours of `Badge`. @default "gray" */
	color?: BadgeColor;
	/**
	 * Minutes it lasts, for the week and day views (the Figma draws from 30 to 120).
	 * @default 60
	 */
	duration?: number;
}

/** What the calendar shows. */
export type CalendarViewMode = "month" | "week" | "day";

/** The texts of the calendar: keys of the `es` catalogue. */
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
	| "addEvent"
	| "eventDetail"
	| "close"
>;

export interface CalendarViewProps {
	/** The events to place on the calendar. */
	events?: CalendarEvent[];
	/** The day marked as today (by default, the system date). Its time sets the line of the current time. */
	today?: Date;
	/** Month shown at the start. By default, that of `today`. */
	month?: Date;
	/**
	 * Events per day; the rest are summed up as "N más…", which opens the list of the day.
	 * @default 3
	 */
	maxEvents?: number;
	/**
	 * Called when a day is pressed (with the mouse, or with the keyboard on its number). In the month view on a narrow
	 * screen it is not called: tapping a day shows its list of events below.
	 */
	onSelectDate?: (date: Date) => void;
	/**
	 * View (controlled). With it, with `onViewChange` or with a `defaultView` other than `month`, the view selector
	 * appears.
	 */
	view?: CalendarViewMode;
	/**
	 * View at the start (uncontrolled).
	 * @default "month"
	 */
	defaultView?: CalendarViewMode;
	/** Called with the new view when the user switches between day, week and month. */
	onViewChange?: (view: CalendarViewMode) => void;
	/** Called when an event is pressed, in any view or in the list of a day: with it, each event is a button. */
	onSelectEvent?: (event: CalendarEvent) => void;
	/**
	 * What opens when an event is pressed, such as an `EventDetail`. The calendar makes room for it at its right, in any
	 * view and in the place of `aside`. Below 896 px of calendar it opens over the page.
	 */
	detail?: ReactNode;
	/** Called when `detail` asks to close, with Escape or with a press outside: take `detail` away here. */
	onCloseDetail?: () => void;
	/** The `id` of the event that `detail` shows, which stays marked. */
	selectedEvent?: string | number;
	/**
	 * Called with a day when the user presses "Añadir" in its list. With it, pressing a day of the month opens a small
	 * card with its events and that button.
	 */
	onAddEvent?: (date: Date) => void;
	/**
	 * Time at which the scroll of the week and day views starts.
	 * @default 8
	 */
	startHour?: number;
	/**
	 * Hours drawn in the week and day views, from the first to the last (for example `[8, 18]` for office hours).
	 * Events outside that range are not seen.
	 * @default [0, 24]
	 */
	hours?: [number, number];
	/** Panel to the right of the day view (the mini calendar or the event detail of the Figma). */
	aside?: ReactNode;
	/**
	 * Level of the heading of the title. It does not change how it looks.
	 * @default 3
	 */
	headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
	/** Text under the heading, such as the number of events. */
	subtitle?: ReactNode;
	/** Actions to the right of the header, such as "New event". */
	actions?: ReactNode;
	/** Texts the component brings, to replace them. */
	labels?: Partial<CalendarViewLabels>;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

// Below this there is no room for seven columns and the detail: the 896px of `@4xl`
const WIDE = 896;
const HOUR = 96; // px per hour, as in the Figma
const day0 = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const same = (a: Date, b: Date) => a.getTime() === b.getTime();
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
// The week starts on Monday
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

/** ISO week number. */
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
 * Events of a day with their slot: the ones that overlap share the width of the column. One that goes past midnight
 * continues on the next day. The ones that are whole out of `first` and `last` do not count: a button there would take
 * the focus.
 */
function layoutDay(events: CalendarEvent[], day: Date, first: number, last: number): Placed[] {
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
		.filter(({ start, end }) => start < Math.min(DAY, last) && end > Math.max(0, first))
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

/** Called with the event and with what was pressed, where the focus goes back. */
type SelectEvent = (event: CalendarEvent, pressed: HTMLElement | null) => void;

const isSelected = (event: CalendarEvent, id?: string | number) => id !== undefined && event.id === id;
const SELECTED = "inset-ring-2 inset-ring-current";

function EventBlock({
	placed,
	origin,
	onSelect,
	selected,
}: {
	placed: Placed;
	origin: number;
	onSelect?: SelectEvent;
	selected?: string | number;
}) {
	const { event, hours, start, end, lane, lanes } = placed;
	const label = `${event.title}, ${hours}`;
	const height = ((end - start) / 60) * HOUR - 4;
	const withTime = end - start >= 45;
	// Lines of 18px, once the padding and the time have their room
	const lines = Math.max(1, Math.floor((height - 8 - (withTime ? 20 : 0)) / 18));
	const body = (
		<>
			<span
				className="line-clamp-1 max-w-full flex-none wrap-anywhere"
				style={{ WebkitLineClamp: lines }}
				aria-hidden="true"
			>
				{event.title}
			</span>
			{withTime ? (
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
				isSelected(event, selected) && SELECTED,
			)}
		>
			{onSelect ? (
				<button
					type="button"
					aria-label={label}
					aria-current={isSelected(event, selected) || undefined}
					onClick={(e) => onSelect(event, e.currentTarget)}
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
				// biome-ignore lint/suspicious/noArrayIndexKey: they are dots, with no name of their own
				<span key={k} className={cx("size-1.5 rounded-full", COLOR[e.color ?? "gray"].dot)} />
			))}
		</span>
	);
}

// 28px a line with a mouse, 36 with a finger
const ROW = "flex gap-2 py-1 pointer-coarse:py-2";

/** The events of one day, one under the other: under the month on a phone and in «N más…». */
function DayList({
	events,
	onSelect,
	selected,
	t,
}: {
	events: CalendarEvent[];
	onSelect?: SelectEvent;
	selected?: string | number;
	t: Messages;
}) {
	if (!events.length) return <p className="m-0 text-sm text-tertiary">{t.noEvents}</p>;
	// At 00:00 there is only a day, with no time
	const timeOf = (event: CalendarEvent) =>
		event.time ?? (minutesOf(event.date) ? clock(minutesOf(event.date)) : undefined);
	const timed = events.some(timeOf);
	return (
		<ul className="m-0 flex list-none flex-col p-0">
			{events.map((event, k) => {
				const body = (
					<>
						{timed ? (
							<span className="min-w-10 flex-none font-semibold text-primary tabular-nums">
								{timeOf(event)}
							</span>
						) : null}{" "}
						<span
							aria-hidden="true"
							className={cx(
								"mt-1.5 size-2 flex-none rounded-full",
								COLOR[event.color ?? "gray"].dot,
							)}
						/>
						<span className="min-w-0 font-medium text-secondary wrap-anywhere">
							{event.title}
						</span>
					</>
				);
				return (
					// biome-ignore lint/suspicious/noArrayIndexKey: several events can share a title
					<li key={k} className="text-sm">
						{onSelect ? (
							<button
								type="button"
								aria-current={isSelected(event, selected) || undefined}
								onClick={(e) => onSelect(event, e.currentTarget)}
								className={cx(
									ROW,
									"-mx-2 w-[calc(100%+16px)] cursor-pointer rounded-md border-0 bg-transparent px-2 text-left font-body text-sm hover:bg-primary_hover focus-visible:shadow-focus-ring focus-visible:outline-none aria-current:bg-active",
								)}
							>
								{body}
							</button>
						) : (
							<div className={ROW}>{body}</div>
						)}
					</li>
				);
			})}
		</ul>
	);
}

/** «N más…»: opens all the events of the day. */
interface DayCardProps {
	/** The day. */
	day: Date;
	/** All its events. */
	events: CalendarEvent[];
	/** Called with the event that is pressed. */
	onSelect?: SelectEvent;
	/** The `id` of the event that is open. */
	selected?: string | number;
	/** With it, the card is small and has a button to add. */
	onAdd?: (date: Date) => void;
	/** The texts. */
	t: Messages;
}

/** The events of a day in a panel next to what opens it: its number or «N más…». */
function DayCard({
	day,
	events,
	onSelect,
	selected,
	onAdd,
	t,
	trigger,
	button,
	open,
	onOpenChange,
}: DayCardProps & {
	trigger: ReactNode;
	/** The button that opens it, for the focus to go back. */
	button: RefObject<HTMLElement | null>;
	open: boolean;
	onOpenChange: (open: boolean) => void;
}) {
	const list = (
		<DayList
			t={t}
			events={events}
			selected={selected}
			onSelect={
				onSelect &&
				((e) => {
					onOpenChange(false);
					onSelect(e, button.current);
				})
			}
		/>
	);
	const name = capital(longDate(day, t.locale));
	if (!onAdd)
		return (
			<Popover open={open} onOpenChange={onOpenChange} title={name} trigger={trigger}>
				{list}
			</Popover>
		);
	return (
		<Popover
			open={open}
			onOpenChange={onOpenChange}
			aria-label={name}
			trigger={trigger}
			width={272}
			className="pt-2 pb-3"
		>
			<div className="-mr-2 mb-1 flex items-center">
				<p className="m-0 flex-1 font-semibold text-primary">
					{capital(new Intl.DateTimeFormat(t.locale, { weekday: "long" }).format(day))}{" "}
					{day.getDate()}
				</p>
				<Button
					size="sm"
					hierarchy="tertiary"
					iconLeading={Plus}
					onClick={() => {
						onOpenChange(false);
						onAdd(day);
					}}
				>
					{t.addEvent}
				</Button>
				<CloseButton label={t.close} onClick={() => onOpenChange(false)} />
			</div>
			{list}
		</Popover>
	);
}

/** «N más…», with the whole list of the day. */
function MoreEvents({ hidden, ...rest }: DayCardProps & { hidden: number }) {
	const [open, setOpen] = useState(false);
	const button = useRef<HTMLButtonElement>(null);
	const { t } = rest;
	return (
		<DayCard
			{...rest}
			button={button}
			open={open}
			onOpenChange={setOpen}
			trigger={
				<button
					ref={button}
					type="button"
					className={cx(
						TOUCH,
						"w-full cursor-pointer rounded-sm border-0 bg-transparent px-2 py-0 text-left font-body text-xs font-semibold text-quaternary hover:text-tertiary focus-visible:shadow-focus-ring focus-visible:outline-none",
					)}
				>
					{t.showMore(hidden)}
				</button>
			}
		/>
	);
}

/** The number of a day, which opens its card. */
function DayNumber({
	label,
	className,
	...rest
}: DayCardProps & {
	label: string;
	className: string;
	open: boolean;
	onOpenChange: (open: boolean) => void;
}) {
	const button = useRef<HTMLButtonElement>(null);
	return (
		<DayCard
			{...rest}
			button={button}
			trigger={
				<button
					ref={button}
					type="button"
					aria-label={label}
					className={cx(
						className,
						"cursor-pointer border-0 p-0 focus-visible:shadow-focus-ring focus-visible:outline-none",
					)}
				>
					{rest.day.getDate()}
				</button>
			}
		/>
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
	selectedEvent,
	selected,
	hideOthersOnMobile,
	t,
}: {
	days: Date[];
	events: CalendarEvent[];
	/** Without it, the hour is not known yet. */
	now?: Date;
	today: Date;
	startHour: number;
	hours: [number, number];
	onSelectEvent?: SelectEvent;
	selectedEvent?: string | number;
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
	const nowMin = now ? minutesOf(now) : -1;
	const nowShown = days.some((d) => same(d, today)) && nowMin >= origin && nowMin <= to * 60;
	return (
		<section
			ref={scroller}
			// biome-ignore lint/a11y/noNoninteractiveTabindex: it scrolls; the keyboard has to be able to focus it to move it
			tabIndex={0}
			aria-label={t.schedule}
			className="max-h-[640px] overflow-y-auto focus-visible:shadow-focus-ring focus-visible:outline-none"
		>
			{/* `clip`: a hidden box still scrolls to show what has the focus, and the hours would move */}
			<div className="relative flex overflow-clip" style={{ height: (to - from) * HOUR }}>
				<div className="relative w-12 flex-none bg-secondary @xl:w-16" aria-hidden="true">
					{Array.from({ length: Math.max(0, to - from - 1) }, (_, i) => (
						<span
							// biome-ignore lint/suspicious/noArrayIndexKey: the hours are fixed positions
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
						const placed = layoutDay(events, d, origin, to * 60);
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
									<EventBlock
										// biome-ignore lint/suspicious/noArrayIndexKey: several events can share a title
										key={k}
										placed={p}
										origin={origin}
										onSelect={onSelectEvent}
										selected={selectedEvent}
									/>
								))}
							</ul>
						);
					})}
				</div>
				{nowShown ? (
					// biome-ignore lint/a11y/useSemanticElements: the line holds the time and the dot, an <hr> cannot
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

/** `given`, or the clock, minute by minute. The server does not know what time it is for whoever looks: it starts empty. */
function useNow(given?: Date): Date | undefined {
	const [now, setNow] = useState<Date>();
	const own = !given;
	useIsoLayoutEffect(() => {
		if (!own) return;
		let timer: ReturnType<typeof setTimeout>;
		const tick = () => {
			setNow(new Date());
			timer = setTimeout(tick, 60000 - (Date.now() % 60000));
		};
		tick();
		return () => clearTimeout(timer);
	}, [own]);
	return given ?? now;
}

/** Calendar with month, week and day views, a header with today's date and navigation. */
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
	detail,
	onCloseDetail,
	selectedEvent,
	onAddEvent,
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
	const now = useNow(todayProp);
	const today = day0(now ?? new Date());
	const startMonth = month ?? today;
	const [view, setView] = useControllable(viewProp, defaultView, onViewChange);
	const hasSelector = viewProp !== undefined || onViewChange !== undefined || defaultView !== "month";
	const root = useRef<HTMLDivElement>(null);
	const side = useRef<HTMLElement>(null);
	const opener = useRef<HTMLElement | null>(null);
	const hasDetail = detail !== undefined && detail !== null && detail !== false;
	const narrow = useWidth(root, WIDE).width < WIDE;
	const beside = hasDetail && !narrow;
	const select: SelectEvent | undefined =
		onSelectEvent &&
		((event, pressed) => {
			opener.current = pressed;
			onSelectEvent(event);
		});
	// The focus goes to the detail when it opens or changes, not when the page loads with it open
	const seen = useRef({ beside, selectedEvent });
	useEffect(() => {
		const before = seen.current;
		seen.current = { beside, selectedEvent };
		if (beside && (!before.beside || before.selectedEvent !== selectedEvent))
			side.current?.focus({ preventScroll: true });
	}, [beside, selectedEvent]);
	// And back when it closes, if it was in it: by then the browser has left it on the page
	const wasBeside = useRef(beside);
	useIsoLayoutEffect(() => {
		if (wasBeside.current && !hasDetail && document.activeElement === document.body)
			opener.current?.focus({ preventScroll: true });
		wasBeside.current = beside;
	}, [beside, hasDetail]);
	const detailName =
		(selectedEvent !== undefined && events.find((e) => e.id === selectedEvent)?.title) || t.eventDetail;
	const [shown, setShown] = useState(() =>
		month ? new Date(startMonth.getFullYear(), startMonth.getMonth(), 1) : today,
	);
	const y = shown.getFullYear();
	const mo = shown.getMonth();
	// The day whose events are listed under the month on a phone: today or, in another month, the first
	const [picked, setPicked] = useState<Date>();
	const day = picked ?? (today.getFullYear() === y && today.getMonth() === mo ? today : new Date(y, mo, 1));
	// The day whose card is open, with `onAddEvent`
	const [card, setCard] = useState<Date>();
	const pressable = onSelectDate || onAddEvent;
	const byDay = new Map<number, CalendarEvent[]>();
	for (const e of [...events].sort((a, b) => a.date.getTime() - b.date.getTime())) {
		const key = day0(e.date).getTime();
		const list = byDay.get(key);
		if (list) list.push(e);
		else byDay.set(key, [e]);
	}
	const eventsOf = (d: Date) => byDay.get(d.getTime()) ?? [];
	// The week starts on Monday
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
	// The detail takes the place of the fixed panel: there is no room for both
	const panel = view === "day" && aside && !hasDetail;
	const dayHeading = (
		<DayHeading className={cx("m-0 mb-2 text-sm font-semibold text-primary", onAddEvent && "mb-0")}>
			{capital(longDate(day, t.locale))}
		</DayHeading>
	);
	const viewLabels: Record<CalendarViewMode, string> = {
		month: t.viewMonth,
		week: t.viewWeek,
		day: t.viewDay,
	};

	return (
		// biome-ignore lint/a11y/noStaticElementInteractions: Escape closes the detail from any control of the calendar
		<div
			ref={root}
			onKeyDown={
				beside && onCloseDetail
					? (e) => {
							// Not the Escape that closes a menu or a day card, which are in their own layer
							if (
								e.key === "Escape" &&
								!e.defaultPrevented &&
								e.currentTarget.contains(e.target as Element)
							)
								onCloseDetail();
						}
					: undefined
			}
			className={cx(
				// It adapts to the width of the calendar itself, not to that of the window
				"@container w-full overflow-hidden rounded-xl border border-secondary bg-primary font-body shadow-xs",
				beside && "flex flex-wrap",
				className,
			)}
		>
			<div
				className={cx(
					"flex flex-wrap items-center gap-4 px-6 py-5 shadow-[inset_0_-1px_0_var(--border-secondary)]",
					beside && "w-full",
				)}
			>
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
							<Badge size="sm" variant="badge" color="gray">
								{t.weekNumber(isoWeek(shown))}
							</Badge>
						</div>
					)}
					{sub ? <p className="m-0 text-sm text-tertiary">{sub}</p> : null}
				</div>
				{/* Together: without room at the side of the title, all of them go below */}
				<div className="flex max-w-full flex-wrap items-center gap-4">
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
							value={view}
							onChange={(v) => setView(v as CalendarViewMode)}
						/>
					) : null}
					{actions ?? null}
				</div>
			</div>
			{/* From half the width: from zero it would fit next to the header, in no room at all */}
			<div className={beside ? "min-w-0 grow basis-1/2" : undefined}>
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
									// biome-ignore lint/suspicious/noArrayIndexKey: the weeks of the month are fixed positions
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
												// biome-ignore lint/a11y/useKeyWithClickEvents: with the keyboard it is chosen with the button of the number
												<td
													key={c.getTime()}
													onClick={
														pressable
															? (e) => {
																	// Not from a button of the cell, nor from the list it opens
																	const at = e.target as Element;
																	if (
																		e.currentTarget.contains(at) &&
																		!at.closest("button")
																	) {
																		onSelectDate?.(c);
																		if (onAddEvent) setCard(c);
																	}
																}
															: undefined
													}
													className={cx(
														"h-28 min-w-0 p-2 align-top shadow-[inset_-1px_-1px_0_var(--border-secondary)] @max-xl:h-13 @max-xl:p-0 @max-xl:shadow-none",
														out
															? "bg-secondary @max-xl:bg-primary"
															: "bg-primary",
														pressable && "cursor-pointer",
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
														{onAddEvent ? (
															<DayNumber
																day={c}
																events={list}
																selected={selectedEvent}
																onSelect={select}
																onAdd={onAddEvent}
																t={t}
																label={label}
																className={cx(
																	number,
																	!isToday && "bg-transparent",
																)}
																open={card !== undefined && same(card, c)}
																onOpenChange={(open) => {
																	if (open) onSelectDate?.(c);
																	setCard(open ? c : undefined);
																}}
															/>
														) : onSelectDate ? (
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
																	// biome-ignore lint/suspicious/noArrayIndexKey: several events can share a title
																	key={k}
																	type={onSelectEvent && "button"}
																	aria-current={
																		isSelected(e, selectedEvent) ||
																		undefined
																	}
																	onClick={
																		select &&
																		((press: {
																			currentTarget: HTMLElement;
																		}) => select(e, press.currentTarget))
																	}
																	title={e.title}
																	className={cx(
																		"flex min-w-0 justify-between gap-1 rounded-md px-2 py-1 text-xs font-semibold inset-ring",
																		COLOR[e.color ?? "gray"].badge,
																		isSelected(e, selectedEvent) &&
																			SELECTED,
																		// Too narrow for both in a line: the time goes under
																		beside && "@4xl:flex-col @4xl:gap-0",
																		onSelectEvent &&
																			"cursor-pointer border-0 text-left font-body hover:brightness-95 focus-visible:shadow-focus-ring focus-visible:outline-none dark:hover:brightness-125",
																	)}
																>
																	<span
																		className={cx(
																			"truncate",
																			beside && "@4xl:max-w-full",
																		)}
																	>
																		{e.title}
																	</span>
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
																onSelect={select}
																selected={selectedEvent}
																onAdd={onAddEvent}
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
							{onAddEvent ? (
								<div className="mb-1 flex items-center justify-between gap-2">
									{dayHeading}
									<Button
										size="sm"
										hierarchy="tertiary"
										iconLeading={Plus}
										className="-mr-3"
										onClick={() => onAddEvent(day)}
									>
										{t.addEvent}
									</Button>
								</div>
							) : (
								dayHeading
							)}
							<DayList
								t={t}
								events={eventsOf(day)}
								onSelect={select}
								selected={selectedEvent}
							/>
						</div>
					</>
				) : (
					<div className={cx(panel ? "flex flex-col lg:flex-row" : undefined)}>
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
								onSelectEvent={select}
								selectedEvent={selectedEvent}
								selected={day0(shown)}
								hideOthersOnMobile={view === "week"}
							/>
						</div>
						{panel ? (
							<aside className="w-full flex-none border-0 border-t border-solid border-secondary lg:w-80 lg:border-t-0 lg:border-l">
								{aside}
							</aside>
						) : null}
					</div>
				)}
			</div>
			{beside ? (
				<aside
					ref={side}
					tabIndex={-1}
					aria-label={detailName}
					className="w-90 flex-none border-0 border-l border-solid border-secondary outline-none @max-4xl:hidden"
				>
					{detail}
				</aside>
			) : null}
			<Layer
				open={hasDetail && narrow}
				from="center"
				label={detailName}
				onClose={onCloseDetail}
				overlayClassName="items-center justify-center"
				panelClassName="max-h-full w-full max-w-100 overflow-y-auto rounded-2xl bg-primary_alt shadow-xl"
			>
				{detail}
			</Layer>
		</div>
	);
}
