// A date typed by hand in `DatePicker`: puts the separators, reads the text and says what is wrong with it.

type Part = "day" | "month" | "year";

export interface DateOrder {
	parts: Part[];
	separator: string;
}

export interface TypedDate {
	date: Date | null;
	/** `HH:mm`, or `null` if the text has no valid time. */
	time: string | null;
	problem: "incomplete" | "date" | "time" | null;
}

const width = (part: Part) => (part === "year" ? 4 : 2);
const pad = (n: number, length = 2) => String(n).padStart(length, "0");

/** The order and separator of a numeric date in a language: `14/03/1989` in `es-ES`, `03/14/1989` in `en-US`. */
export function dateOrder(locale: string): DateOrder {
	const all = new Intl.DateTimeFormat(locale, {
		calendar: "gregory",
		numberingSystem: "latn",
		day: "2-digit",
		month: "2-digit",
		year: "numeric",
	}).formatToParts(new Date(2000, 10, 22));
	return {
		parts: all.map((p) => p.type).filter((t): t is Part => t === "day" || t === "month" || t === "year"),
		separator: /[/.-]/.exec(all.map((p) => (p.type === "literal" ? p.value : "")).join(""))?.[0] ?? "/",
	};
}

/** `new Date(1989, 2, 14)` → `14/03/1989`, or `14/03/1989, 10:30` with a time. */
export function dateToText(date: Date | null, time: string | null, { parts, separator }: DateOrder): string {
	if (!date) return "";
	const value = { day: date.getDate(), month: date.getMonth() + 1, year: date.getFullYear() };
	const text = parts.map((p) => pad(value[p], width(p))).join(separator);
	return time ? `${text}, ${time}` : text;
}

/** The local day as `1989-03-14` (never through UTC, which can move it), with `T10:30` if there is a time. */
export function dateToIso(date: Date, time: string | null): string {
	const day = `${pad(date.getFullYear(), 4)}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
	return time ? `${day}T${time}` : day;
}

const ISO = /^\s*(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})\S*)?\s*$/;

/** An ISO date, in the digits and order of the field. */
function fromIso(text: string, { parts }: DateOrder): string {
	const m = ISO.exec(text);
	if (!m) return text;
	const value = { year: m[1], month: m[2], day: m[3] };
	return `${parts.map((p) => value[p]).join("/")} ${m[4] ? `${m[4]}:${m[5]}` : ""}`;
}

/** Puts the separators in what is typed or pasted at the end of the field: `1403` → `14/03`. */
export function maskDate(raw: string, order: DateOrder, withTime: boolean): string {
	const digits = fromIso(raw, order)
		// "3/" is a finished "03"
		.replace(/(^|\D)(\d)(?=[/.\-: ])/g, "$10$2")
		.replace(/\D/g, "")
		.slice(0, withTime ? 12 : 8);
	let at = 0;
	const date = order.parts.map((p) => {
		const from = at;
		at += width(p);
		return digits.slice(from, at);
	});
	const text = date.filter(Boolean).join(order.separator);
	if (digits.length <= 8) return text;
	return `${text}, ${digits.slice(8, 10)}${digits.length > 10 ? `:${digits.slice(10)}` : ""}`;
}

/** Reads the text as it is. It never corrects a date: 31/02 is a problem, not the 28th. */
export function readDate(text: string, order: DateOrder, withTime: boolean): TypedDate {
	const plain = fromIso(text, order).trim();
	// Only digits, and no more than fit: "14031989" is a whole date
	const run = /^\d+$/.test(plain) && plain.length <= (withTime ? 12 : 8);
	const groups = (run ? maskDate(plain, order, withTime) : plain).match(/\d+/g) ?? [];
	const none = { date: null, time: null };
	const value = { day: 0, month: 0, year: 0 };
	for (const [i, part] of order.parts.entries()) {
		const group = groups[i];
		if (!group || (part === "year" && group.length < 4)) return { ...none, problem: "incomplete" };
		if (group.length > width(part)) return { ...none, problem: "date" };
		value[part] = Number(group);
	}
	const date = new Date(value.year, value.month - 1, value.day);
	// A year below 1000 is a typo, and `Date` reads 0 to 99 as 19xx
	if (value.year < 1000 || date.getMonth() !== value.month - 1 || date.getDate() !== value.day)
		return { ...none, problem: "date" };
	const [hour, minute, ...rest] = groups.slice(3);
	if (!withTime)
		return groups.length > 3 ? { ...none, problem: "date" } : { date, time: null, problem: null };
	if (!hour || !minute || minute.length < 2) return { date, time: null, problem: "incomplete" };
	if (rest.length || hour.length > 2 || minute.length > 2 || Number(hour) > 23 || Number(minute) > 59)
		return { date, time: null, problem: "time" };
	return { date, time: `${hour.padStart(2, "0")}:${minute}`, problem: null };
}
