"use client";

import { CalendarDate, isSameDay } from "@internationalized/date";
import { Calendar, ChevronLeft, ChevronRight } from "@untitledui/icons";
import {
	type ComponentPropsWithRef,
	type KeyboardEvent,
	type Ref,
	useEffect,
	useId,
	useImperativeHandle,
	useRef,
	useState,
} from "react";
import {
	Button as AriaButton,
	Calendar as AriaCalendar,
	RangeCalendar as AriaRangeCalendar,
	CalendarCell,
	type CalendarCellRenderProps,
	CalendarGrid,
	CalendarGridBody,
	CalendarGridHeader,
	CalendarHeaderCell,
	CalendarMonthPicker,
	CalendarYearPicker,
	type DateValue,
	Dialog,
	I18nProvider,
} from "react-aria-components";
import { cx } from "../internal/cx.js";
import {
	type DateOrder,
	dateOrder,
	dateToIso,
	dateToText,
	maskDate,
	readDate,
	type TypedDate,
} from "../internal/date-text.js";
import {
	controlClasses,
	describedBy,
	type FieldProps,
	FieldShell,
	type FieldSize,
	nativeClasses,
} from "../internal/field.js";
import { Floating } from "../internal/floating.js";
import { formatDate } from "../internal/format.js";
import { Layer } from "../internal/layer.js";
import { OptionCombobox } from "../internal/option-combobox.js";
import { OptionSelect } from "../internal/option-select.js";
import { RAISED } from "../internal/raised.js";
import { useControllable } from "../internal/use-controllable.js";
import { useFormReset } from "../internal/use-form-reset.js";
import { Button } from "./Button.js";
import { useMessages } from "./RegulaMessages.js";

/** The dates that were chosen. */
export interface DateRange {
	/** First day of the range, or `null` if none is chosen. */
	start: Date | null;
	/** Last day of the range, or `null` if none is chosen. */
	end?: Date | null;
	/** Chosen time ("10:30") with `time` or `times`. In `onApply`, `start` already carries that time. */
	time?: string;
}

/** A shortcut to a range of dates. */
export interface DatePickerPreset {
	/** The text of the shortcut, such as `Last 7 days`. */
	label: string;
	/** First day of the range the shortcut picks. */
	start: Date;
	/** Without `end`, the preset is a single day. */
	end?: Date;
}

/** A time of the list, when it is more than its text. */
export interface DatePickerTime {
	/** The time, such as `14:30`. */
	time: string;
	/** It is seen, and cannot be chosen: it is taken. */
	disabled?: boolean;
	/** A short text under the time, such as `Completa`. */
	note?: string;
}

/** The texts that the component brings, to replace or translate them. */
export interface DatePickerLabels {
	/** Name of the button that opens the calendar, and of the field when it has no `label`. */
	pickDate: string;
	/** Text of the trigger with no date and no `placeholder`, with a range. */
	pickDates: string;
	/** Accessible name of the panel. */
	dialog: string;
	/** Accessible name of the grid of the month. */
	calendar: string;
	/** Accessible name of the previous month button. */
	previousMonth: string;
	/** Accessible name of the next month button. */
	nextMonth: string;
	/** Text of the cancel button. */
	cancel: string;
	/** Text of the apply button. */
	apply: string;
	/** Text of the button that takes the dates of a range away. */
	clear: string;
	/** Name of the list of times (`times`). */
	times: string;
	/** Name of the list of months. */
	month: string;
	/** Name of the list of years. */
	year: string;
	/** Name of the first date box in the panel of a range. */
	startDate: string;
	/** Name of the last date box in the panel of a range. */
	endDate: string;
	/** Error of a date left half written. Receives the format, such as `dd/mm/aaaa`. */
	dateIncomplete: (format: string) => string;
	/** Error of a date that does not exist, such as 31/02. */
	dateNotReal: string;
	/** Error of a time that does not exist, such as 25:00. */
	timeNotReal: string;
	/** Error of a time that is not in `times`. */
	timeNotAvailable: string;
	/** Error of a date before `min`. */
	dateTooEarly: (date: string) => string;
	/** Error of a date after `max`. */
	dateTooLate: (date: string) => string;
	/** Error of a range that ends before it starts. */
	endBeforeStart: string;
	/** Error of a day that `unavailable` leaves out. */
	dateNotAvailable: string;
	/** Error of a range with a day inside that `unavailable` leaves out. */
	rangeNotAvailable: string;
	/** Name of a day of the calendar that `unavailable` leaves out. Receives the whole date. */
	unavailableDate: (date: string) => string;
	/** What the list of times says when `times` gives none for the day. */
	noTimes: string;
}

/** `size` and `name` are for the field of a single date. */
export interface DatePickerProps extends FieldProps {
	/** Picks a range (start and end) instead of one date. */
	range?: boolean;
	/** The date or the range, controlled: `{ start, end }`, or only `start`. Empty is `{ start: null }`. */
	value?: DateRange;
	/** Initial value: `{ start, end }`; with one date, only `start`. */
	defaultValue?: DateRange;
	/**
	 * Called with the date on Apply, and on leaving the field (or on Enter) after typing one. An empty or wrong field
	 * gives `start: null` if there was a date before.
	 */
	onApply?: (value: DateRange) => void;
	/** Shortcuts on the left of the calendar: "This month", "Last month". */
	presets?: DatePickerPreset[];
	/** Text while there is no date. By default, how to type it (`dd/mm/aaaa`) or, in a range, "Elegir fechas". */
	placeholder?: string;
	/** Opens or closes the panel from outside. */
	open?: boolean;
	/** Whether the panel starts open. */
	defaultOpen?: boolean;
	/** Called when the panel asks to open or close. With `open`, update it here or the panel never closes. */
	onOpenChange?: (open: boolean) => void;
	/** First day allowed. */
	min?: Date;
	/** Last day allowed. */
	max?: Date;
	/**
	 * Says which days cannot be chosen, such as the ones a restaurant closes: `(day) => day.getDay() === 1`. They are
	 * crossed out, and a range cannot have one inside. It is called for every day in view, so it must be quick.
	 */
	unavailable?: (day: Date) => boolean;
	/** Asks for a free time (24 h) after the date: `16/04/2028, 10:30`. Not for ranges. */
	time?: boolean;
	/** Name in the form. Sends the date in ISO: `1989-03-14`, or `2028-04-16T10:30` with a time. */
	name?: string;
	/**
	 * Height of the field: `sm` 36, `md` 40, `lg` 44.
	 * @default "md"
	 */
	size?: FieldSize;
	/** Disables the field, or the button of a range. */
	disabled?: boolean;
	/** Id of the field or of the button, for a `<label htmlFor>` to point at it. */
	id?: string;
	/** The element that takes the focus, to call `focus()` on it: the `<input>` or, with `range`, the button. */
	ref?: Ref<HTMLElement>;
	/**
	 * Available times ("09:00", "09:30"…): a list next to the calendar to choose the time of the chosen day. With it,
	 * Apply waits for a day and a time, and `onApply` receives `start` with the time set, and `time`. Not for ranges. A
	 * time that is full goes as `{ time: "14:30", disabled: true, note: "Completa" }`. If they depend on the day, pass
	 * a function: it receives the day that is being chosen, or `null` if there is none yet, and returns its list.
	 */
	times?: (string | DatePickerTime)[] | ((day: Date | null) => (string | DatePickerTime)[]);
	/**
	 * How it opens: `dropdown` (a floating window next to the button) or `modal` (centred over the page, with a
	 * backdrop and the focus trapped).
	 * @default "dropdown"
	 */
	presentation?: "dropdown" | "modal";
	/** Renders the panel with no field, button or floating window. */
	inline?: boolean;
	/** Day marked as today. By default, the system date. */
	today?: Date;
	/** Replaceable texts. */
	labels?: Partial<DatePickerLabels>;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

type Box = "start" | "end";
type Draft = { start: Date | null; end: Date | null; time: string | null };

const day = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const toCalendar = (d: Date) => new CalendarDate(d.getFullYear(), d.getMonth() + 1, d.getDate());
const toDate = (c: DateValue) => new Date(c.year, c.month - 1, c.day);
const timeOf = (d: Date) => dateToIso(d, d.toTimeString().slice(0, 5)).slice(11);
/** The date, if there is one: `new Date("")` is not. */
const real = (d?: Date | null) => (d && !Number.isNaN(d.getTime()) ? d : null);
const same = (a: Draft, b: Draft) =>
	a.start?.getTime() === b.start?.getTime() && a.end?.getTime() === b.end?.getTime() && a.time === b.time;
const sameDay = (a: Date | null, b: Date | null) => !!a && !!b && a.getTime() === b.getTime();
// "lun" → "Lu", "sáb" → "Sá": the two-letter initials of the guide
const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const weekday = (d: string) => d.charAt(0).toUpperCase() + d.slice(1, 2);

const NAV =
	"inline-flex cursor-pointer rounded-lg border-0 bg-transparent p-2 max-sm:p-1 text-fg-quaternary outline-none transition-colors duration-100 data-hovered:bg-primary_hover data-hovered:text-fg-quaternary_hover data-focus-visible:shadow-focus-ring";
const TODAY_DOT =
	"after:absolute after:bottom-[5px] after:left-1/2 after:-ml-[2.5px] after:size-[5px] after:rounded-full after:content-['']";
// Ends of the range: brand circle over half a cell in the tone of the stretch, inwards
const RANGE_START =
	"rounded-none bg-transparent bg-[radial-gradient(circle,var(--bg-brand-solid)_19.5px,transparent_20px),linear-gradient(to_right,transparent_50%,var(--bg-secondary_hover)_50%)]";
const RANGE_END =
	"rounded-none bg-transparent bg-[radial-gradient(circle,var(--bg-brand-solid)_19.5px,transparent_20px),linear-gradient(to_left,transparent_50%,var(--bg-secondary_hover)_50%)]";

function cellClass(range: boolean, today: CalendarDate) {
	return ({
		date,
		isSelected,
		isSelectionStart,
		isSelectionEnd,
		isOutsideMonth,
	}: CalendarCellRenderProps) => {
		const start = range && isSelectionStart;
		const end = range && isSelectionEnd;
		const selected = range ? start || end : isSelected;
		const between = range && isSelected && !start && !end;
		const isToday = isSameDay(date, today);
		return cx(
			"relative flex size-10 max-sm:aspect-square max-sm:h-auto max-sm:w-full cursor-pointer items-center justify-center rounded-full text-sm text-secondary outline-none transition-colors duration-100 data-focus-visible:shadow-focus-ring",
			!selected && !between && "data-hovered:bg-primary_hover",
			isToday && `bg-tertiary font-medium ${TODAY_DOT} after:bg-fg-brand-primary`,
			between && "rounded-none bg-secondary_hover",
			selected && "font-medium text-white after:bg-fg-white",
			selected && start === end && "bg-brand-solid",
			start && !end && RANGE_START,
			end && !start && RANGE_END,
			"data-disabled:cursor-not-allowed data-disabled:opacity-50",
			"data-unavailable:cursor-not-allowed data-unavailable:line-through data-unavailable:opacity-50",
			isOutsideMonth && "hidden",
		);
	};
}

/** Text input that puts the separators while typing at the end, and leaves the text alone in any other edit. */
function DateInput({
	order,
	withTime,
	onText,
	...rest
}: Omit<ComponentPropsWithRef<"input">, "onChange"> & {
	order: DateOrder;
	withTime: boolean;
	onText: (text: string) => void;
}) {
	return (
		<input
			type="text"
			inputMode="numeric"
			autoComplete="off"
			{...rest}
			onChange={(e) => {
				const { value, selectionStart } = e.target;
				const kind = (e.nativeEvent as InputEvent).inputType ?? "";
				// Some Android keyboards delete with a composition event, not with "delete…"
				const deletes =
					kind.startsWith("delete") ||
					(kind === "insertCompositionText" && value.length < String(rest.value).length);
				onText(
					!deletes && selectionStart === value.length
						? maskDate(value, order, withTime)
						: value.replace(/[^\d/.\-:, ]/g, ""),
				);
			}}
		/>
	);
}

/** Date, with or without time, that is typed or chosen in the calendar, or a range with presets. */
export function DatePicker({
	range = false,
	value,
	defaultValue,
	onApply,
	presets,
	times: timesProp,
	time = false,
	presentation = "dropdown",
	placeholder,
	min,
	max,
	unavailable,
	name,
	size = "md",
	disabled,
	id: givenId,
	ref,
	label: fieldLabel,
	labelAside,
	required,
	hint,
	error,
	open: openProp,
	defaultOpen = false,
	onOpenChange,
	inline,
	today: todayProp,
	labels,
	className,
}: DatePickerProps) {
	const m = useMessages();
	const t: DatePickerLabels = {
		pickDate: m.pickDate,
		pickDates: m.pickDates,
		dialog: m.datePicker,
		calendar: m.calendar,
		previousMonth: m.previousMonth,
		nextMonth: m.nextMonth,
		cancel: m.cancel,
		apply: m.apply,
		clear: m.remove,
		times: m.times,
		month: m.month,
		year: m.year,
		startDate: m.startDate,
		endDate: m.endDate,
		dateIncomplete: m.dateIncomplete,
		dateNotReal: m.dateNotReal,
		timeNotReal: m.timeNotReal,
		timeNotAvailable: m.timeNotAvailable,
		dateTooEarly: m.dateTooEarly,
		dateTooLate: m.dateTooLate,
		endBeforeStart: m.endBeforeStart,
		dateNotAvailable: m.dateNotAvailable,
		rangeNotAvailable: m.rangeNotAvailable,
		unavailableDate: m.unavailableDate,
		noTimes: m.noTimes,
		...labels,
	};
	// A range has no time list, so `times` must not make Apply wait for a time
	const hasTimes = !range && !!timesProp;
	const timesOf = (date: Date | null) =>
		((typeof timesProp === "function" ? timesProp(date) : timesProp) ?? []).map((s) =>
			typeof s === "string" ? { time: s } : s,
		) as DatePickerTime[];
	const isFree = (date: Date | null, at: string | null) =>
		!hasTimes || timesOf(date).some((s) => s.time === at && !s.disabled);
	const withTime = !range && (time || hasTimes);
	const order = dateOrder(m.locale);
	const letters = m.dateLetters;
	const format =
		order.parts.map((p) => letters[p]).join(order.separator) + (withTime ? `, ${letters.time}` : "");
	const toDraft = (from?: DateRange): Draft => {
		const start = real(from?.start);
		const at = start && timeOf(start);
		// With `times`, the hour of the date counts only if it is one of them
		const own = at && (!hasTimes || timesOf(day(start)).some((s) => s.time === at)) ? at : null;
		return {
			start: start && day(start),
			end: range ? real(from?.end) && day(from?.end as Date) : null,
			time: withTime ? (from?.time ?? own) : null,
		};
	};
	const initial = toDraft(value ?? defaultValue);
	const [draft, setDraft] = useState<Draft>(initial);
	const [applied, setApplied] = useState<Draft>(initial);
	// Text being typed. Without it, a box shows its date
	const [typed, setTyped] = useState<Partial<Record<Box, string>>>({});
	const [fieldText, setFieldText] = useState<string>();
	const [touched, setTouched] = useState<Partial<Record<Box | "field", boolean>>>({});
	// The day that did not have the chosen time free, to say why the time is gone
	const [timeLostOn, setTimeLostOn] = useState<Date | null>(null);
	const [open, setOpen] = useControllable(openProp, defaultOpen, onOpenChange);
	const today = toCalendar(todayProp ?? new Date());
	const [focused, setFocused] = useState(() => (initial.start ? toCalendar(initial.start) : today));
	const triggerRef = useRef<HTMLDivElement>(null);
	const fieldRef = useRef<HTMLInputElement>(null);
	// What the browser says when the form is sent with no range chosen
	const [missing, setMissing] = useState("");
	const autoId = useId();
	const id = givenId ?? autoId;
	const element = () => fieldRef.current ?? triggerRef.current?.querySelector("button") ?? null;
	useImperativeHandle(ref, element as () => HTMLElement);

	/** Shows a date that did not come from the person, and forgets what was half written. */
	const put = (next: Draft) => {
		setFieldText(undefined);
		setTouched({});
		setTyped({});
		setDraft(next);
		setApplied(next);
		setFocused(next.start ? toCalendar(next.start) : today);
	};
	// The app rules. What is being written stays while the app gives back what it was told
	if (value !== undefined && !same(initial, applied)) put(initial);

	const read = (text: string) => readDate(text, order, withTime);
	/** What is wrong with a date, or `undefined`. */
	const wrong = ({ date, time: at, problem }: TypedDate) => {
		// The day first: with a day that cannot be chosen, asking for its time would mislead
		if (date && min && date < day(min)) return t.dateTooEarly(dateToText(min, null, order));
		if (date && max && date > day(max)) return t.dateTooLate(dateToText(max, null, order));
		if (date && unavailable?.(date)) return t.dateNotAvailable;
		if (problem === "incomplete") return t.dateIncomplete(format);
		if (problem === "date") return t.dateNotReal;
		if (problem === "time") return t.timeNotReal;
		if (at && !isFree(date, at)) return t.timeNotAvailable;
		return undefined;
	};
	const valid = (date: Date | null, at: string | null) =>
		!!date && (!withTime || !!at) && !wrong({ date, time: at, problem: null });

	const reversed = range && !!draft.start && !!draft.end && draft.end < draft.start;
	/** Whether a range, right in all the rest, has a day that cannot be chosen between its two ends. */
	const interrupted = () => {
		if (!range || !unavailable || !draft.end || reversed) return false;
		if (!valid(draft.start, null) || !valid(draft.end, null)) return false;
		for (
			let d = draft.start as Date;
			d < draft.end;
			d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)
		)
			if (unavailable(d)) return true;
		return false;
	};
	const rangeProblem = reversed ? t.endBeforeStart : interrupted() ? t.rangeNotAvailable : undefined;
	// A range can be taken away: both boxes empty, when there was one
	const cleared =
		range && !required && !!applied.start && !draft.start && !draft.end && !typed.start && !typed.end;
	const complete =
		cleared || (valid(draft.start, draft.time) && (!range || (valid(draft.end, null) && !rangeProblem)));
	const close = () => setOpen(false);
	const clearTyped = () => {
		setTyped({});
		// The error of the field outside stays: its text has not changed
		setTouched(({ field }) => ({ field }));
	};
	const pick = (next: Draft) => {
		clearTyped();
		setDraft(next);
	};
	/** Another day keeps the time, if it has it free. */
	const pickDay = (start: Date) => {
		const free = isFree(start, draft.time);
		pick({ start, end: null, time: free ? draft.time : null });
		setTimeLostOn(draft.time && !free ? start : null);
	};
	const show = (date: Date) => setFocused(toCalendar(date));
	const notify = (value: Draft) => {
		if (withTime && value.start && value.time) {
			const [h = 0, min = 0] = value.time.split(":").map(Number);
			const { start: d } = value;
			const start = new Date(d.getFullYear(), d.getMonth(), d.getDate(), h, min);
			onApply?.({ start, time: value.time });
			return;
		}
		onApply?.(range ? { start: value.start, end: value.end } : { start: value.start });
	};
	// On closing, the focus goes back to the trigger; it cannot be done before, the rest of the page is inert while the
	// panel is open
	const wasOpen = useRef(open);
	useEffect(() => {
		if (wasOpen.current && !open && !inline) triggerRef.current?.querySelector("button")?.focus();
		wasOpen.current = open;
	}, [open, inline]);
	const cancel = () => {
		pick(applied);
		setFocused(applied.start ? toCalendar(applied.start) : today);
		close();
	};
	const apply = () => {
		clearTyped();
		setFieldText(undefined);
		setApplied(draft);
		close();
		notify(draft);
	};
	useFormReset(element, () => {
		setMissing("");
		put(initial);
		if (value === undefined && !same(initial, applied)) notify(initial);
	});
	const choosePreset = (p: DatePickerPreset) => {
		const start = day(p.start);
		if (range) pick({ start, end: day(p.end ?? p.start), time: null });
		else pickDay(start);
		show(start);
	};

	const shownField = fieldText ?? dateToText(applied.start, applied.time, order);
	const fieldRead = fieldText === undefined ? undefined : read(fieldText);
	const fieldProblem = fieldRead && fieldText ? wrong(fieldRead) : undefined;
	const typeField = (text: string) => {
		setFieldText(text);
		setTouched({});
		setTyped({});
		const { date, time: at } = read(text);
		setDraft({ start: date, end: null, time: at });
		if (date) show(date);
	};
	/** On leaving the field: takes the date, or says what is wrong and leaves the text as it is. */
	const commitField = () => {
		if (fieldText === undefined || !fieldRead) return;
		const next: Draft =
			fieldText && !fieldProblem
				? { start: fieldRead.date, end: null, time: fieldRead.time }
				: { start: null, end: null, time: null };
		if (fieldProblem) setTouched({ field: true });
		else setFieldText(undefined);
		const dayChanged = !sameDay(next.start, applied.start) && next.start !== applied.start;
		if (dayChanged || next.time !== applied.time) {
			setApplied(next);
			notify(next);
		}
	};
	// The browser stops the form with the same message
	useEffect(() => fieldRef.current?.setCustomValidity(fieldProblem ?? ""), [fieldProblem]);

	const boxText = (box: Box) => typed[box] ?? dateToText(draft[box], draft.time, order);
	const boxProblem = (box: Box) => {
		const text = typed[box];
		return text ? wrong(read(text)) : undefined;
	};
	const typeBox = (box: Box, text: string) => {
		setTyped({ ...typed, [box]: text });
		setTouched({ ...touched, [box]: false });
		const { date, time: at } = read(text);
		setDraft({ ...draft, [box]: date, time: at });
		if (date) show(date);
	};
	const leaveBox = (box: Box) => {
		if (boxProblem(box)) setTouched({ ...touched, [box]: true });
		else setTyped({ ...typed, [box]: undefined });
	};
	/** A date that was not typed, such as the one of a preset, can be out of the limits too. */
	const outOfLimits = (box: Box) =>
		typed[box] === undefined && draft[box]
			? wrong({ date: draft[box], time: draft.time, problem: null })
			: undefined;
	const panelProblem =
		(touched.start && boxProblem("start")) ||
		(touched.end && boxProblem("end")) ||
		outOfLimits("start") ||
		outOfLimits("end") ||
		rangeProblem ||
		(timeLostOn && !draft.time && sameDay(timeLostOn, draft.start) && t.timeNotAvailable) ||
		// A day chosen with no time yet: says why Apply waits. With `times`, the list already shows it
		(withTime &&
			!hasTimes &&
			draft.start &&
			!draft.time &&
			typed.start === undefined &&
			t.dateIncomplete(format)) ||
		undefined;

	const times = hasTimes ? timesOf(draft.start) : [];
	const calendarBody = (
		<>
			<div className="mb-3 flex items-center justify-between">
				<AriaButton slot="previous" aria-label={t.previousMonth} className={NAV}>
					<ChevronLeft size={20} />
				</AriaButton>
				<div className="flex min-w-0 items-center gap-1">
					<CalendarMonthPicker format="long">
						{({ value, onChange, items }) => (
							<div className="w-31">
								<OptionSelect
									variant="field"
									size="sm"
									aria-label={t.month}
									value={String(value)}
									options={items.map((i) => ({
										value: String(i.id),
										label: capital(i.formatted),
									}))}
									onChange={(v) => onChange(Number(v))}
								/>
							</div>
						)}
					</CalendarMonthPicker>
					{/* A hundred years each way from the month in view, cut by `min` and `max` */}
					<CalendarYearPicker visibleYears={200}>
						{({ value, onChange, items }) => (
							<div className="w-24">
								<OptionCombobox
									size="sm"
									icon={null}
									aria-label={t.year}
									// By year, not by `id`: it is the place in the list, which moves with the year in view
									value={String(items[value as number]?.date.year)}
									options={items.map((i) => ({
										value: String(i.date.year),
										label: i.formatted,
									}))}
									onChange={(v) =>
										onChange(items.findIndex((i) => String(i.date.year) === v))
									}
								/>
							</div>
						)}
					</CalendarYearPicker>
				</div>
				<AriaButton slot="next" aria-label={t.nextMonth} className={NAV}>
					<ChevronRight size={20} />
				</AriaButton>
			</div>
			{/* Vertical separation of 4px between rows, like the grid of the guide; the negative margin removes that of the
			    edges */}
			<CalendarGrid
				weekdayStyle="short"
				className="-my-1 border-separate border-spacing-x-0 border-spacing-y-1 max-sm:mx-auto max-sm:w-full max-sm:max-w-70 max-sm:table-fixed"
			>
				<CalendarGridHeader>
					{(d) => (
						<CalendarHeaderCell className="size-10 max-sm:w-auto p-0 text-sm font-medium text-secondary">
							{weekday(d)}
						</CalendarHeaderCell>
					)}
				</CalendarGridHeader>
				<CalendarGridBody>
					{(date) => (
						<CalendarCell
							date={date}
							className={cellClass(range, today)}
							render={(props, { isUnavailable }) => (
								<div
									{...props}
									{...(isUnavailable && {
										"aria-label": t.unavailableDate(props["aria-label"] ?? ""),
									})}
								/>
							)}
						/>
					)}
				</CalendarGridBody>
			</CalendarGrid>
		</>
	);

	const calendarProps = {
		"aria-label": t.calendar,
		firstDayOfWeek: "mon" as const,
		focusedValue: focused,
		onFocusChange: setFocused,
		minValue: min && toCalendar(min),
		maxValue: max && toCalendar(max),
		isDateUnavailable: unavailable && ((d: DateValue) => unavailable(toDate(d))),
		autoFocus: !inline,
		className: "px-6 py-5 max-sm:px-3",
	};

	const dateBox = (box: Box, boxLabel: string) => {
		const bad = !!touched[box] && !!boxProblem(box);
		return (
			<div
				className={cx(
					controlClasses("sm", bad),
					withTime ? "w-38 pointer-coarse:w-42 max-sm:w-46" : "w-28 pointer-coarse:w-32",
				)}
			>
				<DateInput
					order={order}
					withTime={withTime}
					value={boxText(box)}
					placeholder={format}
					aria-label={boxLabel}
					aria-invalid={bad || (box === "end" && reversed) || undefined}
					aria-describedby={panelProblem ? `${id}-panel-error` : undefined}
					onText={(text) => typeBox(box, text)}
					onBlur={() => leaveBox(box)}
					onKeyDown={(e: KeyboardEvent) => {
						if (e.key !== "Enter") return;
						// Inside a form, Enter would send it
						e.preventDefault();
						if (complete) apply();
						else leaveBox(box);
					}}
					className={cx(nativeClasses("sm"), "w-full")}
				/>
			</div>
		);
	};

	const panel = (
		<div
			className={cx(
				// In a short window it scrolls inside, and its buttons stay in view
				RAISED,
				"max-h-[inherit] scroll-pb-20 overflow-x-hidden overflow-y-auto rounded-2xl font-body shadow-[var(--shadow-xl),inset_0_0_0_1px_var(--border-secondary_alt)] max-sm:flex-col",
				// In a phone, 12px free on each side, and the presets and the times in rows that scroll
				inline
					? "inline-flex max-sm:w-full max-sm:max-w-82"
					: "flex max-sm:w-[min(calc(100vw-24px),328px)]",
			)}
		>
			{presets?.length ? (
				<div className="flex w-38 flex-none flex-col gap-0.5 p-3 shadow-[inset_-1px_0_0_var(--border-secondary)] max-sm:w-full max-sm:flex-row max-sm:overflow-x-auto max-sm:shadow-[inset_0_-1px_0_var(--border-secondary)]">
					{presets.map((p) => {
						const on =
							sameDay(draft.start, day(p.start)) &&
							(!range || sameDay(draft.end, day(p.end ?? p.start)));
						return (
							<button
								key={p.label}
								type="button"
								aria-pressed={on}
								onClick={() => choosePreset(p)}
								className={cx(
									"cursor-pointer rounded-md border-0 bg-transparent px-3 py-2 text-left text-sm max-sm:flex-none max-sm:whitespace-nowrap font-medium text-secondary transition-colors duration-100 hover:bg-primary_hover hover:text-secondary_hover focus-visible:shadow-focus-ring focus-visible:outline-none",
									on && "bg-primary_hover text-secondary_hover",
								)}
							>
								{p.label}
							</button>
						);
					})}
				</div>
			) : null}
			<div className="flex min-w-0 flex-col">
				<div className="flex justify-center max-sm:flex-col">
					<I18nProvider locale={m.locale}>
						{range ? (
							<AriaRangeCalendar
								{...calendarProps}
								value={
									draft.start && draft.end && !rangeProblem
										? { start: toCalendar(draft.start), end: toCalendar(draft.end) }
										: null
								}
								onChange={(v) =>
									v && pick({ start: toDate(v.start), end: toDate(v.end), time: null })
								}
							>
								{calendarBody}
							</AriaRangeCalendar>
						) : (
							<AriaCalendar
								{...calendarProps}
								// A typed day that cannot be chosen is not painted as chosen
								value={
									draft.start && !wrong({ date: draft.start, time: null, problem: null })
										? toCalendar(draft.start)
										: null
								}
								onChange={(v) => pickDay(toDate(v))}
							>
								{calendarBody}
							</AriaCalendar>
						)}
					</I18nProvider>
					{times.length || (hasTimes && typeof timesProp === "function") ? (
						<div className="relative w-32 flex-none shadow-[inset_1px_0_0_var(--border-secondary)] max-sm:w-full max-sm:shadow-[inset_0_1px_0_var(--border-secondary)]">
							<fieldset
								aria-label={t.times}
								className="absolute inset-0 m-0 flex min-w-0 flex-col gap-0.5 overflow-y-auto border-0 p-3 max-sm:static max-sm:flex-row max-sm:overflow-x-auto"
							>
								{times.length ? null : (
									<p className="m-0 text-center text-sm text-tertiary">
										{draft.start ? t.noTimes : t.pickDate}
									</p>
								)}
								{times.map(({ time, disabled, note }) => {
									const on = draft.time === time;
									return (
										<button
											key={time}
											type="button"
											aria-pressed={on}
											disabled={disabled}
											onClick={() => pick({ ...draft, time })}
											className={cx(
												"cursor-pointer rounded-md border-0 bg-transparent px-3 py-2 text-center text-sm max-sm:flex-none font-medium text-secondary transition-colors duration-100 not-disabled:hover:bg-primary_hover not-disabled:hover:text-secondary_hover focus-visible:shadow-focus-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
												on &&
													"bg-brand-solid text-white not-disabled:hover:bg-brand-solid_hover not-disabled:hover:text-white",
											)}
										>
											{time}
											{note ? (
												<>
													{" "}
													<span className="block text-xs font-normal">{note}</span>
												</>
											) : null}
										</button>
									);
								})}
							</fieldset>
						</div>
					) : null}
				</div>
				<div className="flex flex-wrap items-center justify-between gap-3 sticky bottom-0 bg-primary_alt p-4 shadow-[inset_0_1px_0_var(--border-secondary)] max-sm:p-3">
					<div className="flex items-center gap-2">
						{dateBox("start", range ? t.startDate : t.pickDate)}
						{range ? (
							<>
								<span className="text-quaternary">-</span>
								{dateBox("end", t.endDate)}
							</>
						) : null}
					</div>
					<div className="flex gap-3">
						{range && !required && applied.start ? (
							<Button
								hierarchy="tertiary"
								size="sm"
								disabled={cleared}
								onClick={() => pick({ start: null, end: null, time: null })}
							>
								{t.clear}
							</Button>
						) : null}
						<Button hierarchy="secondary" size="sm" onClick={cancel}>
							{t.cancel}
						</Button>
						<Button size="sm" disabled={!complete} onClick={apply}>
							{t.apply}
						</Button>
					</div>
					{panelProblem ? (
						<p
							id={`${id}-panel-error`}
							role="alert"
							className="m-0 w-0 min-w-full text-sm text-error-primary"
						>
							{panelProblem}
						</p>
					) : null}
				</div>
			</div>
		</div>
	);

	if (inline)
		return (
			<fieldset
				aria-label={t.dialog}
				className={cx("m-0 inline-flex min-w-0 border-0 p-0 max-sm:w-full", className)}
			>
				{panel}
			</fieldset>
		);

	const overlay =
		presentation === "modal" ? (
			<Layer
				open={open}
				onClose={cancel}
				from="center"
				label={t.dialog}
				overlayClassName="items-center justify-center"
				panelClassName="flex max-h-full max-w-full"
			>
				{panel}
			</Layer>
		) : (
			<Floating
				triggerRef={triggerRef}
				isOpen={open}
				onOpenChange={(next) => (next ? setOpen(true) : cancel())}
				placement="bottom start"
				offset={8}
			>
				<Dialog aria-label={t.dialog} className="max-h-[inherit] outline-none">
					{panel}
				</Dialog>
			</Floating>
		);

	if (!range) {
		const message = error || (touched.field ? fieldProblem : undefined);
		return (
			<FieldShell
				id={id}
				label={fieldLabel}
				labelAside={labelAside}
				required={required}
				hint={hint}
				error={message}
				size={size}
				className={className}
			>
				<div ref={triggerRef} className={controlClasses(size, message, disabled)}>
					<button
						type="button"
						aria-label={t.pickDate}
						aria-haspopup="dialog"
						aria-expanded={open}
						disabled={disabled}
						onClick={() => setOpen(!open)}
						className="inline-flex flex-none cursor-pointer rounded-sm border-0 bg-transparent p-0 text-fg-quaternary transition-colors duration-100 hover:text-fg-quaternary_hover focus-visible:shadow-focus-ring focus-visible:outline-none disabled:cursor-not-allowed"
					>
						<Calendar size={20} />
					</button>
					<DateInput
						ref={fieldRef}
						id={id}
						order={order}
						withTime={withTime}
						value={shownField}
						placeholder={placeholder || format}
						aria-label={fieldLabel ? undefined : placeholder || t.pickDate}
						required={required}
						disabled={disabled}
						{...describedBy(id, { hint, error: message })}
						onText={typeField}
						onBlur={commitField}
						onKeyDown={(e) => {
							if (e.key === "Enter") commitField();
						}}
						onInvalid={() => setTouched({ field: true })}
						className={nativeClasses(size)}
					/>
					{name ? (
						<input
							type="hidden"
							name={name}
							disabled={disabled}
							value={
								fieldRead
									? fieldRead.date && !fieldProblem
										? dateToIso(fieldRead.date, fieldRead.time)
										: ""
									: applied.start
										? dateToIso(applied.start, applied.time)
										: ""
							}
						/>
					) : null}
				</div>
				{overlay}
			</FieldShell>
		);
	}

	const label =
		applied.start && applied.end
			? `${formatDate(applied.start, m.locale)} - ${formatDate(applied.end, m.locale)}`
			: placeholder || t.pickDates;

	const message = error || (applied.start ? undefined : missing);
	const described = describedBy(id, { hint, error: message })["aria-describedby"];

	return (
		<FieldShell
			id={id}
			label={fieldLabel}
			labelAside={labelAside}
			required={required}
			hint={hint}
			error={message}
			className={cx("inline-flex", className)}
		>
			<div ref={triggerRef} className="relative inline-flex">
				{/* A button cannot be required: this field stops the form, and its focus goes to the button */}
				{required ? (
					<>
						<span id={`${id}-required`} hidden>
							{m.required}
						</span>
						<input
							className="sr-only bottom-0"
							tabIndex={-1}
							aria-hidden="true"
							required
							disabled={disabled}
							value={applied.start ? "1" : ""}
							onChange={() => {}}
							onInvalid={(e) => setMissing(e.currentTarget.validationMessage)}
							// After the browser's own bubble: it closes when the field loses the focus
							onFocus={() =>
								setTimeout(() => triggerRef.current?.querySelector("button")?.focus())
							}
						/>
					</>
				) : null}
				<Button
					id={id}
					hierarchy="secondary"
					size="sm"
					iconLeading={Calendar}
					disabled={disabled}
					aria-haspopup="dialog"
					aria-expanded={open}
					aria-labelledby={fieldLabel ? `${id}-label ${id}-value` : undefined}
					aria-describedby={
						[required && `${id}-required`, described].filter(Boolean).join(" ") || undefined
					}
					onClick={() => setOpen(!open)}
					className={cx(
						// `text-tertiary` and not `text-placeholder`: in a button the text has to reach 4.5:1 (in dark, the placeholder
						// one does not)
						!applied.start && "text-tertiary",
						message && "shadow-[var(--shadow-xs),inset_0_0_0_1px_var(--border-error_subtle)]",
					)}
				>
					<span id={`${id}-value`}>{label}</span>
				</Button>
			</div>
			{overlay}
		</FieldShell>
	);
}
