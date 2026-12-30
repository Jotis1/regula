// Common base of the Stream family (Twitch), design §12. Without "use client": server components use it.

import {
	BellRinging01,
	CalendarHeart01,
	CoinsHand,
	CoinsStacked02,
	Diamond01,
	Diamond02,
	Gift01,
	Heart,
	HeartHand,
	Lightning02,
	MessageHeartCircle,
	Star01,
	StickerSquare,
	Train,
	UserCheck01,
	UsersRight,
} from "@untitledui/icons";
import type { CSSProperties } from "react";
import { streamEvents } from "../messages/stream-events.js";
import { formatCurrency, formatNumber } from "./format.js";
import type { IconComponent } from "./icon.js";

/**
 * Root of every Stream component: always dark. `dark-mode` redefines the tokens in its subtree (the
 * `data-theme="dark"` of the bundle), so it looks the same inside a light page (`.jm-st` of the bundle).
 */
export const STREAM_ROOT = "dark-mode font-body text-primary antialiased";

/** Clock figures and counters: Geist with tabular numbers, so that they do not jiggle when they change. */
export const TABULAR = "font-body tabular-nums";

/** A bar that changes its value: the same time and curve as `useTween`, so it goes along with its figure. */
export const STREAM_BAR =
	"transition-[width] duration-260 ease-[cubic-bezier(.215,.61,.355,1)] motion-reduce:transition-none";

export type StreamMotion = "enter" | "exit";

/**
 * Enter and exit, the limited exception to "no decorative animations" (guide, Stream - Movimiento).
 * It enters in 250 ms with a fade and an 8px rise; it leaves in 200 ms rising 8px. With `prefers-reduced-motion`,
 * only a fade. No keyframes: the enter is a transition from `@starting-style` (`starting:` variant), so
 * it shows when the element mounts; the exit, a transition when `motion` changes to `exit`. Curves of the bundle.
 * With less motion only `opacity` is animated and the offset stays at 0 (no jumps).
 */
export function streamMotion(state: StreamMotion | undefined): string | undefined {
	if (state === "enter")
		return "transition-[opacity,translate] duration-250 ease-[cubic-bezier(.2,.7,.2,1)] starting:translate-y-2 starting:opacity-0 motion-reduce:transition-opacity motion-reduce:starting:translate-y-0";
	if (state === "exit")
		return "-translate-y-2 opacity-0 transition-[opacity,translate] duration-200 ease-in motion-reduce:translate-y-0 motion-reduce:transition-opacity";
	return undefined;
}

/** What can happen in a stream: the first eight and `streak`, `charity` and `hype` on Twitch, the rest on YouTube. */
export type StreamEventType =
	| "follow"
	| "sub"
	| "resub"
	| "gift"
	| "raid"
	| "bits"
	| "donation"
	| "redemption"
	| "streak"
	| "charity"
	| "hype"
	| "subscriber"
	| "member"
	| "milestone"
	| "memberGift"
	| "superChat"
	| "superSticker"
	| "jewels";

/** Icon of each type of event, shared by StreamAlert and StreamEvents. Their texts, in `messages/stream-events`. */
export const STREAM_ICONS: Record<StreamEventType, IconComponent> = {
	follow: Heart,
	sub: Star01,
	resub: CalendarHeart01,
	gift: Gift01,
	raid: UsersRight,
	bits: Diamond01,
	donation: CoinsHand,
	redemption: CoinsStacked02,
	streak: Lightning02,
	charity: HeartHand,
	hype: Train,
	subscriber: BellRinging01,
	member: UserCheck01,
	milestone: CalendarHeart01,
	memberGift: Gift01,
	superChat: MessageHeartCircle,
	superSticker: StickerSquare,
	jewels: Diamond02,
};

/** A type that is not in the list (Twitch sets them) counts as `follow`. */
export const streamType = (type: StreamEventType): StreamEventType =>
	Object.hasOwn(STREAM_ICONS, type) ? type : "follow";

export const streamIcon = (type: StreamEventType) => STREAM_ICONS[streamType(type)];

/** What an event brings, to write its sentence. */
export interface StreamEventData {
	/** The event's figure: money, bits, raid viewers, gifted subs or streams in a row. */
	amount?: number;
	/** Months of a renewal. */
	months?: number;
	/** Level of a subscription. */
	tier?: number | string;
	/** Name of the reward of a redemption. Plain text: the channel writes it on Twitch. */
	reward?: string;
	/** ISO code of the money in `amount`, such as `USD`. */
	currency?: string;
}

/** What is said of a type of event. */
export interface StreamEventText {
	/** Its name: "Raid entrante". */
	name: string;
	/** What its figure counts, without the figure: "espectadores". Gets the figure, for the singular. */
	unit?: (n: number) => string;
	/** Its sentence: "Ya no hay vuelta atrás.". Money does not use it: its figure says it. */
	detail?: (event: StreamEventData) => string;
}

/** Texts of the events, by type, to replace or translate them. What is missing stays as it is. */
export type StreamEventLabels = Partial<Record<StreamEventType, Partial<StreamEventText>>>;

/** The texts of a type of event, with the ones that replace them. */
export const streamText = (type: StreamEventType, labels?: StreamEventLabels): StreamEventText => ({
	...streamEvents[streamType(type)],
	...labels?.[streamType(type)],
});

/** A figure that is one. The data may not be there yet: `0 / 0` is not a number. */
export const finite = (n: number | undefined) => (Number.isFinite(n) ? n : undefined);

/** Money in its currency. The code comes from the platform: one that does not exist leaves the bare figure. */
export function streamMoney(amount: number, currency = "EUR", locale?: string): string {
	try {
		return formatCurrency(amount, currency, locale);
	} catch {
		return formatNumber(amount, undefined, locale);
	}
}

const MONEY = new Set<StreamEventType>(["donation", "charity", "superChat", "superSticker"]);
const COUNTED = new Set<StreamEventType>(["bits", "raid", "gift", "memberGift", "streak", "jewels"]);

const FIGURED = new Set<StreamEventType>(["raid", "bits", "gift", "memberGift", "jewels"]);

/** The figure of an event that has one: whether it is money and, if not, what it counts. */
export function streamFigure(type: StreamEventType, amount?: number, labels?: StreamEventLabels) {
	if (amount == null || !(FIGURED.has(type) || MONEY.has(type))) return undefined;
	const money = MONEY.has(type);
	return { money, unit: money ? undefined : streamText(type, labels).unit?.(amount) };
}

export type StreamAlertSize = "sm" | "md" | "lg";

const QUIET = new Set<StreamEventType>(["follow", "subscriber", "redemption", "streak"]);

/** How big an event is (design D3 of redesign-stream). Fifty is only a lot in euros: fifty yen are not. */
export function streamSize(
	type: StreamEventType,
	{ amount = 0, currency = "EUR" }: StreamEventData,
	message?: string,
): StreamAlertSize {
	const big =
		type === "raid" ||
		type === "hype" ||
		((type === "gift" || type === "memberGift") && amount >= 10) ||
		(type === "bits" && amount >= 1000) ||
		(MONEY.has(type) && currency.toUpperCase() === "EUR" && amount >= 50);
	if (big) return "lg";
	return QUIET.has(type) && !message ? "sm" : "md";
}

/** Default text of an alert, with the voice of the suite (`stDetail` of the bundle). */
export function streamDetail(
	type: StreamEventType,
	e: StreamEventData,
	labels?: StreamEventLabels,
	locale?: string,
): string {
	if (MONEY.has(type)) return e.amount == null ? "" : streamMoney(e.amount, e.currency, locale);
	return streamText(type, labels).detail?.(e) ?? "";
}

/** Short line of an event in a list: "Donación - 5,00 €", "Raid entrante - 1.284" (`stShort`). */
export function streamShort(
	type: StreamEventType,
	e: StreamEventData,
	labels?: StreamEventLabels,
	locale?: string,
): string {
	const { name, unit } = streamText(type, labels);
	let extra = "";
	if (MONEY.has(type) && e.amount != null) extra = streamMoney(e.amount, e.currency, locale);
	else if ((type === "resub" || type === "milestone") && e.months)
		extra = `${formatNumber(e.months, undefined, locale)} ${unit?.(e.months) ?? ""}`;
	else if (COUNTED.has(type) && e.amount != null) extra = formatNumber(e.amount, undefined, locale);
	else if (type === "redemption" && e.reward) extra = e.reward;
	return name + (extra ? ` - ${extra}` : "");
}

/**
 * Stable keys for lists that grow at one end (StreamEvents, ChatBox): `id` if there is one and, if not, the
 * content, with a counter for the repeated ones. With the position as key, when a new item enters with the
 * list full nothing is mounted and the enter (`starting:`) is not seen.
 */
export function stableKeys<T>(items: T[], content: (item: T) => string): string[] {
	const seen = new Map<string, number>();
	return items.map((it) => {
		const id = (it as { id?: string | number }).id;
		const base = id != null ? `id:${id}` : content(it);
		const n = seen.get(base) ?? 0;
		seen.set(base, n + 1);
		return `${base}#${n}`;
	});
}

/** Text of a node to derive a key from: only strings and numbers. */
export const keyText = (node: unknown) =>
	typeof node === "string" || typeof node === "number" ? String(node) : "";

/** Date of StreamCountdown and StreamScene: `Date`, ISO text or milliseconds. */
export type StreamTime = Date | string | number;

const ms = (t: StreamTime) => new Date(t).getTime();

/** Seconds left (never negative): until `target` from `now` (or the current time), or `seconds`. */
export function secondsLeft(p: { seconds?: number; target?: StreamTime; now?: StreamTime }): number {
	if (p.target != null)
		return Math.max(
			0,
			finite(Math.round((ms(p.target) - (p.now != null ? ms(p.now) : Date.now())) / 1000)) ?? 0,
		);
	return Math.max(0, Math.floor(finite(p.seconds) ?? 0));
}

/** `90` → `01:30`; `3725` → `1:02:05` (h:mm:ss past one hour). */
export function streamClock(total: number): string {
	const t = Math.max(0, Math.floor(finite(total) ?? 0));
	const h = Math.floor(t / 3600);
	const m = Math.floor((t % 3600) / 60);
	const s = t % 60;
	const z = (n: number) => String(n).padStart(2, "0");
	return `${h ? `${h}:${z(m)}` : z(m)}:${z(s)}`;
}

/**
 * Grid of `border-primary` faded towards the edges (`.jm-st-grid` of the bundle): StreamScene uses it every
 * 96px with an ellipse of 70 % × 65 %; ChannelBanner, every 80px with 80 % × 90 %.
 * The lines are 2px of the canvas and never less than one of the screen: shrunk, they would disappear.
 */
export function streamGrid(size: number, ellipse: string): CSSProperties {
	// color-fijo: fade mask (only the alpha counts), like BackgroundPattern
	const mask = `radial-gradient(ellipse ${ellipse} at 50% 50%, black, transparent)`;
	const line = "max(2px, 1px / var(--stage-scale, 1))";
	return {
		backgroundImage: `linear-gradient(to right, var(--border-primary) ${line}, transparent ${line}), linear-gradient(to bottom, var(--border-primary) ${line}, transparent ${line})`,
		backgroundSize: `${size}px ${size}px`,
		backgroundPosition: "center",
		maskImage: mask,
		WebkitMaskImage: mask,
	};
}
